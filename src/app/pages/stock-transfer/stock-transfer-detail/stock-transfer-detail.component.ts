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
  StockTransferItem,
  StockTransferLineItem,
} from '../../../interfaces/common/stock-transfer.interface';
import { StockTransferService } from '../../../services/common/stock-transfer.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import {
  BadgeComponent,
  BadgeTone,
  ButtonComponent,
  PageHeaderComponent,
} from '../../../shared/ui';
import {
  StockTransferCancelDialogComponent,
  StockTransferCancelDialogResult,
} from '../stock-transfer-cancel-dialog/stock-transfer-cancel-dialog.component';
import {
  getStockTransferLineLotNumber,
  getStockTransferLineProductCode,
  getStockTransferLineProductName,
  getStockTransferLineTargetLotNumber,
  getStockTransferLineVariantLabel,
  getStockTransferStatusLabel,
  getStockTransferStatusTone,
  getStockTransferTotalQty,
  getStockTransferWarehouseName,
} from '../stock-transfer.utils';

@Component({
  selector: 'app-stock-transfer-detail',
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
  ],
  templateUrl: './stock-transfer-detail.component.html',
  styleUrl: './stock-transfer-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockTransferDetailComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly stockTransferService = inject(StockTransferService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly XCircleIcon = XCircle;

  readonly transferId = signal('');
  readonly loading = signal(false);
  readonly transfer = signal<StockTransferItem | null>(null);

  readonly canCancel = computed(() => {
    const st = this.transfer();
    return Boolean(st && st.status === 'posted');
  });

  readonly totalQty = computed(() => {
    const st = this.transfer();
    return st ? getStockTransferTotalQty(st) : 0;
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.transferId.set(id);
    if (id) {
      this.loadTransfer(id);
    } else {
      void this.router.navigate(['/stock/transfers']);
    }
  }

  goBack(): void {
    void this.router.navigate(['/stock/transfers']);
  }

  cancelTransfer(): void {
    const st = this.transfer();
    if (!st || !this.canCancel()) {
      return;
    }
    const dialogRef = this.dialog.open(StockTransferCancelDialogComponent, {
      data: {
        transferNo: st.transferNo,
        fromWarehouseName: this.getFromWarehouseName(),
        toWarehouseName: this.getToWarehouseName(),
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result: StockTransferCancelDialogResult | null | undefined) => {
        if (!result?.reason) {
          return;
        }
        this.stockTransferService
          .cancelTransfer(st._id, { reason: result.reason })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success) {
                this.uiService.success(
                  res.message || 'Stock transfer cancelled',
                );
                this.loadTransfer(st._id);
              } else {
                this.uiService.error(
                  res.message || 'Could not cancel stock transfer',
                );
              }
            },
            error: () => {
              this.uiService.error(
                'Failed to cancel stock transfer. Please try again.',
              );
            },
          });
      });
  }

  getStatusLabel(): string {
    const st = this.transfer();
    return st ? getStockTransferStatusLabel(st.status) : '';
  }

  getStatusTone(): BadgeTone {
    const st = this.transfer();
    return st ? getStockTransferStatusTone(st.status) : 'neutral';
  }

  getFromWarehouseName(): string {
    const st = this.transfer();
    return st ? getStockTransferWarehouseName(st.fromWarehouse) : '—';
  }

  getToWarehouseName(): string {
    const st = this.transfer();
    return st ? getStockTransferWarehouseName(st.toWarehouse) : '—';
  }

  getCreatedByName(): string {
    const st = this.transfer();
    if (st && typeof st.createdBy === 'object' && st.createdBy !== null) {
      return st.createdBy.name || st.createdBy.email || '—';
    }
    return '—';
  }

  getProductName(line: StockTransferLineItem): string {
    return getStockTransferLineProductName(line);
  }

  getProductCode(line: StockTransferLineItem): string {
    return getStockTransferLineProductCode(line);
  }

  getVariantLabel(line: StockTransferLineItem): string {
    return getStockTransferLineVariantLabel(line);
  }

  getSourceLotNumber(line: StockTransferLineItem): string {
    return getStockTransferLineLotNumber(line);
  }

  getTargetLotNumber(line: StockTransferLineItem): string {
    return getStockTransferLineTargetLotNumber(line);
  }

  private loadTransfer(id: string): void {
    this.loading.set(true);
    this.stockTransferService
      .getTransferById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            this.transfer.set(res.data);
          } else {
            this.uiService.error(res.message || 'Stock transfer not found');
            void this.router.navigate(['/stock/transfers']);
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load stock transfer details');
          void this.router.navigate(['/stock/transfers']);
        },
      });
  }
}
