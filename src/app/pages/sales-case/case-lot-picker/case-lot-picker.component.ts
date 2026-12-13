import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  AlertTriangle,
  Check,
  Lock,
  LucideAngularModule,
  RefreshCw,
} from 'lucide-angular';
import {
  LotPickerBlockedItem,
  LotPickerItem,
} from '../../../interfaces/common/stock.interface';
import { StockService } from '../../../services/common/stock.service';
import { PermissionService } from '../../../services/core/permission.service';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import { BadgeComponent, ButtonComponent, InputComponent } from '../../../shared/ui';

@Component({
  selector: 'app-case-lot-picker',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule,
    BadgeComponent,
    ButtonComponent,
    InputComponent,
    TakaPipe,
    DateDmyPipe,
  ],
  templateUrl: './case-lot-picker.component.html',
  styleUrl: './case-lot-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseLotPickerComponent implements OnChanges {
  private readonly stockService = inject(StockService);
  private readonly permissionService = inject(PermissionService);

  @Input() productId: string | null = null;
  @Input() variantId: string | null = null;
  @Input() selectedLotId: string | null = null;
  @Input() allowExpiredOverride = false;
  @Input() overrideReason = '';

  @Output() lotSelected = new EventEmitter<LotPickerItem>();
  @Output() overrideChanged = new EventEmitter<{
    allowExpiredOverride: boolean;
    overrideReason: string;
  }>();

  readonly CheckIcon = Check;
  readonly LockIcon = Lock;
  readonly AlertIcon = AlertTriangle;
  readonly RefreshIcon = RefreshCw;

  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly availableLots = signal<LotPickerItem[]>([]);
  readonly blockedLots = signal<LotPickerBlockedItem[]>([]);
  readonly overrideOpen = signal(false);
  readonly overrideError = signal('');

  localOverrideReason = '';

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());
  readonly isOwner = computed(() => this.permissionService.isOwner());
  readonly hasExpiredBlocked = computed(() =>
    this.blockedLots().some((lot) => lot.isExpired && lot.availableQty > 0),
  );

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['overrideReason']) {
      this.localOverrideReason = this.overrideReason || '';
    }
    if (
      changes['productId'] ||
      changes['variantId'] ||
      changes['allowExpiredOverride']
    ) {
      if (this.productId) {
        this.fetchLots();
      } else {
        this.availableLots.set([]);
        this.blockedLots.set([]);
        this.errorMessage.set('');
      }
    }
  }

  fetchLots(): void {
    if (!this.productId) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.stockService
      .lotPicker({
        product: this.productId,
        variant: this.variantId ?? null,
        allowExpiredOverride: this.allowExpiredOverride || undefined,
        overrideReason: this.allowExpiredOverride
          ? this.localOverrideReason.trim()
          : undefined,
      })
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            const lots = res.data.lots ?? [];
            const blocked = res.data.blocked ?? [];
            this.availableLots.set(lots);
            this.blockedLots.set(blocked);

            if (this.selectedLotId) {
              const matched = lots.find((l) => l._id === this.selectedLotId);
              if (matched) {
                this.lotSelected.emit(matched);
              }
            }
          } else {
            this.errorMessage.set(res.message || 'Could not load lots.');
          }
        },
        error: (err) => {
          this.loading.set(false);
          this.errorMessage.set(
            err?.error?.message ||
              'Could not load lots. Check your connection and retry.',
          );
        },
      });
  }

  selectLot(lot: LotPickerItem): void {
    this.lotSelected.emit(lot);
  }

  toggleOverridePanel(): void {
    this.overrideError.set('');
    this.overrideOpen.update((v) => !v);
  }

  applyExpiredOverride(): void {
    const reason = this.localOverrideReason.trim();
    if (!reason) {
      this.overrideError.set('Please enter a reason for using an expired lot.');
      return;
    }
    this.overrideError.set('');
    this.overrideChanged.emit({
      allowExpiredOverride: true,
      overrideReason: reason,
    });
  }

  clearExpiredOverride(): void {
    this.overrideError.set('');
    this.overrideOpen.set(false);
    this.localOverrideReason = '';
    this.overrideChanged.emit({
      allowExpiredOverride: false,
      overrideReason: '',
    });
  }

  isExpiringSoon(expiry: string | null): boolean {
    if (!expiry) {
      return false;
    }
    const expDate = new Date(expiry);
    if (Number.isNaN(expDate.getTime())) {
      return false;
    }
    const diffDays = (expDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24);
    return diffDays >= 0 && diffDays <= 60;
  }
}
