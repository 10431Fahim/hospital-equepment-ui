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
  Pencil,
  XCircle,
} from 'lucide-angular';
import {
  PurchaseOrderItem,
  PurchaseOrderLineItem,
} from '../../../interfaces/common/purchase-order.interface';
import { PurchaseOrderService } from '../../../services/common/purchase-order.service';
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
  PurchaseOrderCancelDialogComponent,
  PurchaseOrderCancelDialogResult,
} from '../purchase-order-cancel-dialog/purchase-order-cancel-dialog.component';
import {
  getLineProductCode,
  getLineProductName,
  getLineVariantLabel,
  getPurchaseOrderReceivedQty,
  getPurchaseOrderStatusLabel,
  getPurchaseOrderStatusTone,
  getPurchaseOrderSupplierName,
  getPurchaseOrderTotalAmount,
  getPurchaseOrderTotalQty,
} from '../purchase-order.utils';

@Component({
  selector: 'app-purchase-order-detail',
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
  templateUrl: './purchase-order-detail.component.html',
  styleUrl: './purchase-order-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseOrderDetailComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly purchaseOrderService = inject(PurchaseOrderService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PencilIcon = Pencil;
  readonly XCircleIcon = XCircle;

  readonly orderId = signal<string>('');
  readonly loading = signal(false);
  readonly order = signal<PurchaseOrderItem | null>(null);

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());

  readonly canEdit = computed(() => {
    const po = this.order();
    return Boolean(po && po.status === 'open');
  });

  readonly canCancel = computed(() => {
    const po = this.order();
    return Boolean(
      po && (po.status === 'open' || po.status === 'partly-received'),
    );
  });

  readonly totalOrdered = computed(() => {
    const po = this.order();
    return po ? getPurchaseOrderTotalQty(po) : 0;
  });

  readonly totalReceived = computed(() => {
    const po = this.order();
    return po ? getPurchaseOrderReceivedQty(po) : 0;
  });

  readonly totalAmount = computed(() => {
    const po = this.order();
    return po ? getPurchaseOrderTotalAmount(po) : 0;
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.orderId.set(id);
    if (id) {
      this.loadOrder(id);
    } else {
      void this.router.navigate(['/purchase/orders']);
    }
  }

  goBack(): void {
    void this.router.navigate(['/purchase/orders']);
  }

  openEdit(): void {
    const po = this.order();
    if (!po || po.status !== 'open') {
      return;
    }
    void this.router.navigate(['/purchase/orders', po._id, 'edit']);
  }

  cancelOrder(): void {
    const po = this.order();
    if (!po || !this.canCancel()) {
      return;
    }
    const dialogRef = this.dialog.open(PurchaseOrderCancelDialogComponent, {
      data: {
        orderNo: po.orderNo,
        supplierName: getPurchaseOrderSupplierName(po),
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result: PurchaseOrderCancelDialogResult | null | undefined) => {
        if (!result?.reason) {
          return;
        }
        this.purchaseOrderService
          .cancelPurchaseOrder(po._id, { reason: result.reason })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success) {
                this.uiService.success(
                  res.message || 'Purchase order cancelled',
                );
                this.loadOrder(po._id);
              } else {
                this.uiService.error(
                  res.message || 'Could not cancel purchase order',
                );
              }
            },
            error: () => {
              this.uiService.error(
                'Failed to cancel purchase order. Please try again.',
              );
            },
          });
      });
  }

  getStatusLabel(): string {
    const po = this.order();
    return po ? getPurchaseOrderStatusLabel(po.status) : '';
  }

  getStatusTone(): BadgeTone {
    const po = this.order();
    return po ? getPurchaseOrderStatusTone(po.status) : 'neutral';
  }

  getSupplierName(): string {
    const po = this.order();
    return po ? getPurchaseOrderSupplierName(po) : '—';
  }

  getSupplierPhone(): string {
    const po = this.order();
    if (po && typeof po.supplier === 'object' && po.supplier !== null) {
      return po.supplier.phone || '';
    }
    return '';
  }

  getCreatedByName(): string {
    const po = this.order();
    if (po && typeof po.createdBy === 'object' && po.createdBy !== null) {
      return po.createdBy.name;
    }
    return '—';
  }

  getProductName(line: PurchaseOrderLineItem): string {
    return getLineProductName(line);
  }

  getProductCode(line: PurchaseOrderLineItem): string {
    return getLineProductCode(line);
  }

  getVariantLabel(line: PurchaseOrderLineItem): string {
    return getLineVariantLabel(line);
  }

  getRemainingQty(line: PurchaseOrderLineItem): number {
    return Math.max(0, (line.quantity || 0) - (line.receivedQuantity || 0));
  }

  getLineTotal(line: PurchaseOrderLineItem): number {
    return (line.quantity || 0) * (line.expectedUnitPrice || 0);
  }

  getLineReceiveLabel(line: PurchaseOrderLineItem): string {
    const received = line.receivedQuantity || 0;
    if (received <= 0) {
      return 'Pending';
    }
    if (received >= line.quantity) {
      return 'Received';
    }
    return 'Partial';
  }

  getLineReceiveTone(line: PurchaseOrderLineItem): BadgeTone {
    const received = line.receivedQuantity || 0;
    if (received <= 0) {
      return 'neutral';
    }
    if (received >= line.quantity) {
      return 'positive';
    }
    return 'warning';
  }

  private loadOrder(id: string): void {
    this.loading.set(true);
    this.purchaseOrderService
      .getPurchaseOrderById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            this.order.set(res.data);
          } else {
            this.uiService.error('Purchase order not found');
            void this.router.navigate(['/purchase/orders']);
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Failed to load purchase order');
          void this.router.navigate(['/purchase/orders']);
        },
      });
  }
}
