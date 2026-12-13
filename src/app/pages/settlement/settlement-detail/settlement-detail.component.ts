import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import {
  ArrowLeft,
  LucideAngularModule,
  XCircle,
} from 'lucide-angular';
import {
  SettlementAllocationItem,
  SettlementItem,
} from '../../../interfaces/common/settlement.interface';
import { SettlementService } from '../../../services/common/settlement.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  ButtonComponent,
  PageHeaderComponent,
} from '../../../shared/ui';
import {
  SettlementCancelDialogComponent,
  SettlementCancelDialogResult,
} from '../settlement-cancel-dialog/settlement-cancel-dialog.component';
import {
  SETTLEMENT_PARTY_TYPE_LABELS,
  getSettlementAccountName,
  getSettlementAdvanceAmount,
  getSettlementAllocatedTotal,
  getSettlementNo,
  getSettlementPartyName,
  getSettlementStatusLabel,
  getSettlementStatusTone,
  getSettlementTypeLabel,
} from '../settlement.utils';

@Component({
  selector: 'app-settlement-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    LucideAngularModule,
    CanDirective,
    PageHeaderComponent,
    ButtonComponent,
    BadgeComponent,
    DateDmyPipe,
    TakaPipe,
  ],
  templateUrl: './settlement-detail.component.html',
  styleUrl: './settlement-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettlementDetailComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly settlementService = inject(SettlementService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly XCircleIcon = XCircle;

  readonly settlementId = signal('');
  readonly loading = signal(false);
  readonly settlement = signal<SettlementItem | null>(null);

  readonly canCancel = computed(() => {
    const item = this.settlement();
    return Boolean(
      item &&
        item.status === 'posted' &&
        this.permissionService.can('collectionsPayments', 'cancel'),
    );
  });

  readonly allocatedTotal = computed(() => {
    const item = this.settlement();
    return item ? getSettlementAllocatedTotal(item) : 0;
  });

  readonly advanceAmount = computed(() => {
    const item = this.settlement();
    return item ? getSettlementAdvanceAmount(item) : 0;
  });

  readonly getSettlementNo = getSettlementNo;
  readonly getSettlementTypeLabel = getSettlementTypeLabel;
  readonly getSettlementPartyName = getSettlementPartyName;
  readonly getSettlementAccountName = getSettlementAccountName;
  readonly getSettlementStatusTone = getSettlementStatusTone;
  readonly getSettlementStatusLabel = getSettlementStatusLabel;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.settlementId.set(id);
    if (id) {
      this.loadSettlement(id);
    } else {
      void this.router.navigate(['/money/collections-payments']);
    }
  }

  partyTypeLabel(item: SettlementItem): string {
    return SETTLEMENT_PARTY_TYPE_LABELS[item.partyType] ?? item.partyType;
  }

  docTypeLabel(alloc: SettlementAllocationItem): string {
    switch (alloc.documentType) {
      case 'salesCase':
      case 'case':
        return 'Sales case';
      case 'purchaseReceipt':
      case 'purchase-receipt':
        return 'Purchase receipt';
      default:
        return alloc.documentType || 'Document';
    }
  }

  canOpenDocument(alloc: SettlementAllocationItem): boolean {
    return (
      Boolean(alloc.documentId) &&
      (alloc.documentType === 'salesCase' ||
        alloc.documentType === 'case' ||
        alloc.documentType === 'purchaseReceipt' ||
        alloc.documentType === 'purchase-receipt')
    );
  }

  openDocument(alloc: SettlementAllocationItem): void {
    if (!alloc.documentId) return;
    if (
      alloc.documentType === 'salesCase' ||
      alloc.documentType === 'case'
    ) {
      void this.router.navigate(['/sales/cases', alloc.documentId]);
    } else if (
      alloc.documentType === 'purchaseReceipt' ||
      alloc.documentType === 'purchase-receipt'
    ) {
      void this.router.navigate(['/purchase/receipts', alloc.documentId]);
    }
  }

  goBack(): void {
    void this.router.navigate(['/money/collections-payments']);
  }

  cancelSettlement(): void {
    const item = this.settlement();
    if (!item || !this.canCancel()) return;

    const dialogRef = this.dialog.open<
      SettlementCancelDialogComponent,
      { settlementNo: string; partyName?: string },
      SettlementCancelDialogResult | undefined
    >(SettlementCancelDialogComponent, {
      data: {
        settlementNo: getSettlementNo(item),
        partyName: getSettlementPartyName(item),
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (!result?.reason) return;
        this.settlementService
          .cancelSettlement(item._id, { reason: result.reason })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success) {
                this.uiService.success('Settlement cancelled.');
                this.loadSettlement(item._id);
              } else {
                this.uiService.error(
                  res.message || 'Could not cancel settlement.',
                );
              }
            },
            error: (err) => {
              this.uiService.error(
                err?.error?.message || 'Could not cancel settlement.',
              );
            },
          });
      });
  }

  private loadSettlement(id: string): void {
    this.loading.set(true);
    this.settlementService
      .getSettlementById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            this.settlement.set(res.data);
          } else {
            this.uiService.error(res.message || 'Settlement not found.');
            void this.router.navigate(['/money/collections-payments']);
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load settlement details.');
          void this.router.navigate(['/money/collections-payments']);
        },
      });
  }
}
