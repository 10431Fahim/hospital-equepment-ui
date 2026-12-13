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
  ExternalLink,
  FileText,
  LucideAngularModule,
  Pencil,
  Wallet,
  XCircle,
} from 'lucide-angular';
import { formatDateDMY } from '../../../core/utils/money.util';
import { AttachmentItem } from '../../../interfaces/common/attachment.interface';
import {
  ExtraCostPaidTo,
  ExtraCostType,
  PurchaseReceiptItem,
  PurchaseReceiptLineItem,
} from '../../../interfaces/common/purchase-receipt.interface';
import { AttachmentService } from '../../../services/common/attachment.service';
import { PurchaseReceiptService } from '../../../services/common/purchase-receipt.service';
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
  PurchaseReceiptCancelDialogComponent,
  PurchaseReceiptCancelDialogResult,
} from '../purchase-receipt-cancel-dialog/purchase-receipt-cancel-dialog.component';
import {
  getExtraCostPaidToLabel,
  getExtraCostTypeLabel,
  getPurchaseReceiptPaymentStatus,
  getPurchaseReceiptPoOrderNo,
  getPurchaseReceiptStatusLabel,
  getPurchaseReceiptStatusTone,
  getPurchaseReceiptSupplierName,
  getPurchaseReceiptTotalQty,
  getPurchaseReceiptWarehouseName,
  getReceiptLineProductCode,
  getReceiptLineProductName,
  getReceiptLineVariantLabel,
} from '../purchase-receipt.utils';

@Component({
  selector: 'app-purchase-receipt-detail',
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
  templateUrl: './purchase-receipt-detail.component.html',
  styleUrl: './purchase-receipt-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseReceiptDetailComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly purchaseReceiptService = inject(PurchaseReceiptService);
  private readonly attachmentService = inject(AttachmentService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PencilIcon = Pencil;
  readonly XCircleIcon = XCircle;
  readonly FileTextIcon = FileText;
  readonly ExternalLinkIcon = ExternalLink;
  readonly WalletIcon = Wallet;

  readonly receiptId = signal<string>('');
  readonly loading = signal(false);
  readonly receipt = signal<PurchaseReceiptItem | null>(null);

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());

  readonly canEdit = computed(() => {
    const pr = this.receipt();
    return Boolean(pr && pr.status === 'posted');
  });

  readonly canCancel = computed(() => {
    const pr = this.receipt();
    return Boolean(pr && pr.status === 'posted');
  });

  readonly paymentStatus = computed(() => {
    const pr = this.receipt();
    return pr ? getPurchaseReceiptPaymentStatus(pr) : null;
  });

  readonly canPay = computed(() => {
    const pr = this.receipt();
    const pay = this.paymentStatus();
    return Boolean(
      pr &&
        pr.status === 'posted' &&
        pay &&
        pay.due > 0 &&
        this.permissionService.can('collectionsPayments', 'create'),
    );
  });

  readonly totalQty = computed(() => {
    const pr = this.receipt();
    return pr ? getPurchaseReceiptTotalQty(pr) : 0;
  });

  readonly attachments = computed<AttachmentItem[]>(() => {
    const pr = this.receipt();
    if (!pr?.invoiceAttachments) {
      return [];
    }
    return pr.invoiceAttachments.filter(
      (a): a is AttachmentItem => typeof a === 'object' && a !== null,
    );
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.receiptId.set(id);
    if (id) {
      this.loadReceipt(id);
    } else {
      void this.router.navigate(['/purchase/receipts']);
    }
  }

  goBack(): void {
    void this.router.navigate(['/purchase/receipts']);
  }

  openEdit(): void {
    const pr = this.receipt();
    if (!pr || pr.status !== 'posted') {
      return;
    }
    void this.router.navigate(['/purchase/receipts', pr._id, 'edit']);
  }

  paySupplier(): void {
    const pr = this.receipt();
    if (!pr) return;
    const supplierId =
      typeof pr.supplier === 'string' ? pr.supplier : pr.supplier?._id || '';
    void this.router.navigate(['/money/collections-payments/new'], {
      queryParams: {
        type: 'pay-supplier',
        partyId: supplierId,
        documentId: pr._id,
      },
    });
  }

  openPo(): void {
    const pr = this.receipt();
    if (!pr?.purchaseOrder) {
      return;
    }
    const poId =
      typeof pr.purchaseOrder === 'object'
        ? pr.purchaseOrder._id
        : pr.purchaseOrder;
    if (poId) {
      void this.router.navigate(['/purchase/orders', poId]);
    }
  }

  cancelReceipt(): void {
    const pr = this.receipt();
    if (!pr || !this.canCancel()) {
      return;
    }
    const dialogRef = this.dialog.open(PurchaseReceiptCancelDialogComponent, {
      data: {
        receiptNo: pr.receiptNo,
        supplierName: getPurchaseReceiptSupplierName(pr),
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(
        (result: PurchaseReceiptCancelDialogResult | null | undefined) => {
          if (!result?.reason) {
            return;
          }
          this.purchaseReceiptService
            .cancelPurchaseReceipt(pr._id, { reason: result.reason })
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
              next: (res) => {
                if (res.success) {
                  this.uiService.success(
                    res.message || 'Purchase receipt cancelled',
                  );
                  this.loadReceipt(pr._id);
                } else {
                  this.uiService.error(
                    res.message || 'Could not cancel purchase receipt',
                  );
                }
              },
              error: (err) => {
                this.uiService.error(
                  err?.error?.message ||
                    'Failed to cancel purchase receipt. Please try again.',
                );
              },
            });
        },
      );
  }

  statusLabel(pr: PurchaseReceiptItem): string {
    return getPurchaseReceiptStatusLabel(pr.status);
  }

  statusTone(pr: PurchaseReceiptItem) {
    return getPurchaseReceiptStatusTone(pr.status);
  }

  supplierName(pr: PurchaseReceiptItem): string {
    return getPurchaseReceiptSupplierName(pr);
  }

  warehouseName(pr: PurchaseReceiptItem): string {
    return getPurchaseReceiptWarehouseName(pr);
  }

  poOrderNo(pr: PurchaseReceiptItem): string {
    return getPurchaseReceiptPoOrderNo(pr);
  }

  lineProductName(line: PurchaseReceiptLineItem): string {
    return getReceiptLineProductName(line);
  }

  lineProductCode(line: PurchaseReceiptLineItem): string {
    return getReceiptLineProductCode(line);
  }

  lineVariantLabel(line: PurchaseReceiptLineItem): string {
    return getReceiptLineVariantLabel(line);
  }

  lineSubtotal(line: PurchaseReceiptLineItem): number {
    return (Number(line.quantity) || 0) * (Number(line.unitPrice) || 0);
  }

  formatLotFields(lotFields?: Record<string, unknown>): string {
    if (!lotFields) {
      return '—';
    }
    const parts: string[] = [];
    for (const [key, val] of Object.entries(lotFields)) {
      if (val === undefined || val === null || val === '') {
        continue;
      }
      if (key === 'expiryDate' || key === 'manufacturingDate') {
        const label = key === 'expiryDate' ? 'Exp' : 'Mfg';
        parts.push(`${label}: ${formatDateDMY(String(val))}`);
      } else if (key === 'serialNumber') {
        parts.push(`S/N: ${String(val)}`);
      } else if (key === 'barcode') {
        parts.push(`Barcode: ${String(val)}`);
      } else if (key === 'mrp') {
        parts.push(`MRP: ${String(val)}`);
      } else {
        parts.push(`${key}: ${String(val)}`);
      }
    }
    return parts.length > 0 ? parts.join(' • ') : '—';
  }

  extraCostTypeLabel(type: ExtraCostType): string {
    return getExtraCostTypeLabel(type);
  }

  extraCostPaidToLabel(paidTo: ExtraCostPaidTo): string {
    return getExtraCostPaidToLabel(paidTo);
  }

  attachmentUrl(url?: string): string {
    return this.attachmentService.resolveUrl(url);
  }

  isImageAttachment(att: AttachmentItem): boolean {
    return Boolean(att.mimeType?.startsWith('image/'));
  }

  createdByName(pr: PurchaseReceiptItem): string {
    if (typeof pr.createdBy === 'object' && pr.createdBy !== null) {
      return pr.createdBy.name;
    }
    return '—';
  }

  private loadReceipt(id: string): void {
    this.loading.set(true);
    this.purchaseReceiptService
      .getPurchaseReceiptById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            this.receipt.set(res.data);
          } else {
            this.uiService.error(res.message || 'Purchase receipt not found');
            void this.router.navigate(['/purchase/receipts']);
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load purchase receipt');
          void this.router.navigate(['/purchase/receipts']);
        },
      });
  }
}
