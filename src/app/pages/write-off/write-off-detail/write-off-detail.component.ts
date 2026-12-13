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
import { ArrowLeft, LucideAngularModule, XCircle } from 'lucide-angular';
import {
  WriteOffItem,
  WriteOffLineItem,
} from '../../../interfaces/common/write-off.interface';
import { WriteOffService } from '../../../services/common/write-off.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  BadgeTone,
  ButtonComponent,
  PageHeaderComponent,
} from '../../../shared/ui';
import {
  WriteOffCancelDialogComponent,
  WriteOffCancelDialogResult,
} from '../write-off-cancel-dialog/write-off-cancel-dialog.component';
import {
  getWriteOffLineLotNumber,
  getWriteOffLineProductCode,
  getWriteOffLineProductName,
  getWriteOffLineVariantLabel,
  getWriteOffLineWarehouseName,
  getWriteOffReasonLabel,
  getWriteOffReasonTone,
  getWriteOffStatusLabel,
  getWriteOffStatusTone,
  getWriteOffTotalQty,
} from '../write-off.utils';

@Component({
  selector: 'app-write-off-detail',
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
  templateUrl: './write-off-detail.component.html',
  styleUrl: './write-off-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WriteOffDetailComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly writeOffService = inject(WriteOffService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly XCircleIcon = XCircle;

  readonly writeOffId = signal('');
  readonly loading = signal(false);
  readonly writeOff = signal<WriteOffItem | null>(null);

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());

  readonly canCancel = computed(() => {
    const wo = this.writeOff();
    return Boolean(wo && wo.status === 'posted');
  });

  readonly totalQty = computed(() => {
    const wo = this.writeOff();
    return wo ? getWriteOffTotalQty(wo) : 0;
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.writeOffId.set(id);
    if (id) {
      this.loadWriteOff(id);
    } else {
      void this.router.navigate(['/stock/write-offs']);
    }
  }

  goBack(): void {
    void this.router.navigate(['/stock/write-offs']);
  }

  cancelWriteOff(): void {
    const wo = this.writeOff();
    if (!wo || !this.canCancel()) {
      return;
    }
    const dialogRef = this.dialog.open(WriteOffCancelDialogComponent, {
      data: { writeOffNo: wo.writeOffNo },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result: WriteOffCancelDialogResult | null | undefined) => {
        if (!result?.reason) {
          return;
        }
        this.writeOffService
          .cancelWriteOff(wo._id, { reason: result.reason })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success) {
                this.uiService.success(res.message || 'Write-off cancelled');
                this.loadWriteOff(wo._id);
              } else {
                this.uiService.error(
                  res.message || 'Could not cancel write-off',
                );
              }
            },
            error: () => {
              this.uiService.error(
                'Failed to cancel write-off. Please try again.',
              );
            },
          });
      });
  }

  getReasonLabel(): string {
    const wo = this.writeOff();
    return wo ? getWriteOffReasonLabel(wo.reason) : '';
  }

  getReasonTone(): BadgeTone {
    const wo = this.writeOff();
    return wo ? getWriteOffReasonTone(wo.reason) : 'neutral';
  }

  getStatusLabel(): string {
    const wo = this.writeOff();
    return wo ? getWriteOffStatusLabel(wo.status) : '';
  }

  getStatusTone(): BadgeTone {
    const wo = this.writeOff();
    return wo ? getWriteOffStatusTone(wo.status) : 'neutral';
  }

  getCreatedByName(): string {
    const wo = this.writeOff();
    if (wo && typeof wo.createdBy === 'object' && wo.createdBy !== null) {
      return wo.createdBy.name || wo.createdBy.email || '—';
    }
    return '—';
  }

  getProductName(line: WriteOffLineItem): string {
    return getWriteOffLineProductName(line);
  }

  getProductCode(line: WriteOffLineItem): string {
    return getWriteOffLineProductCode(line);
  }

  getVariantLabel(line: WriteOffLineItem): string {
    return getWriteOffLineVariantLabel(line);
  }

  getLotNumber(line: WriteOffLineItem): string {
    return getWriteOffLineLotNumber(line);
  }

  getWarehouseName(line: WriteOffLineItem): string {
    return getWriteOffLineWarehouseName(line);
  }

  getLineLoss(line: WriteOffLineItem): number {
    return (Number(line.quantity) || 0) * (Number(line.unitCost) || 0);
  }

  private loadWriteOff(id: string): void {
    this.loading.set(true);
    this.writeOffService
      .getWriteOffById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            this.writeOff.set(res.data);
          } else {
            this.uiService.error(res.message || 'Write-off not found');
            void this.router.navigate(['/stock/write-offs']);
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load write-off details');
          void this.router.navigate(['/stock/write-offs']);
        },
      });
  }
}
