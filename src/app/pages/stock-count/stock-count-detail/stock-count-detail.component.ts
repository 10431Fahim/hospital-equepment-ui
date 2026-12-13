import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  QueryList,
  ViewChildren,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import {
  ArrowLeft,
  CheckCircle2,
  LucideAngularModule,
  QrCode,
  Send,
  XCircle,
} from 'lucide-angular';
import { forkJoin } from 'rxjs';
import { formatDateDMY } from '../../../core/utils/money.util';
import { ProductItem } from '../../../interfaces/common/product.interface';
import {
  StockCountItem,
  StockCountLineItem,
  StockCountPopulatedLot,
  StockCountStatus,
} from '../../../interfaces/common/stock-count.interface';
import {
  StockLotItem,
  StockPopulatedProduct,
  StockPopulatedVariant,
} from '../../../interfaces/common/stock.interface';
import { ProductService } from '../../../services/common/product.service';
import { StockCountService } from '../../../services/common/stock-count.service';
import { StockInsightService } from '../../../services/common/stock-insight.service';
import { StockService } from '../../../services/common/stock.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import {
  BadgeComponent,
  BarcodeScannerComponent,
  ButtonComponent,
  ConfirmDialogComponent,
  PageHeaderComponent,
} from '../../../shared/ui';
import {
  StockCountCancelDialogComponent,
  StockCountCancelDialogResult,
} from '../stock-count-cancel-dialog/stock-count-cancel-dialog.component';
import {
  getStockCountStatusLabel,
  getStockCountStatusTone,
  getStockCountUserName,
  getStockCountWarehouseName,
} from '../stock-count.utils';

@Component({
  selector: 'app-stock-count-detail',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    LucideAngularModule,
    CanDirective,
    PageHeaderComponent,
    ButtonComponent,
    BadgeComponent,
    BarcodeScannerComponent,
    DateDmyPipe,
  ],
  templateUrl: './stock-count-detail.component.html',
  styleUrl: './stock-count-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockCountDetailComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly stockCountService = inject(StockCountService);
  private readonly stockInsightService = inject(StockInsightService);
  private readonly stockService = inject(StockService);
  private readonly productService = inject(ProductService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly QrCodeIcon = QrCode;
  readonly SendIcon = Send;
  readonly CheckCircle2Icon = CheckCircle2;
  readonly XCircleIcon = XCircle;

  @ViewChildren('qtyInput') qtyInputs!: QueryList<
    ElementRef<HTMLInputElement>
  >;

  readonly countId = signal('');
  readonly loading = signal(false);
  readonly busy = signal(false);
  readonly stockCount = signal<StockCountItem | null>(null);
  readonly scannerOpen = signal(false);
  readonly activeLotId = signal<string | null>(null);
  readonly savingLotId = signal<string | null>(null);
  readonly searchTerm = signal('');

  private readonly productsById = signal<Map<string, ProductItem>>(new Map());
  private readonly warehouseLotsById = signal<Map<string, StockLotItem>>(
    new Map(),
  );
  readonly draftCounts = signal<Record<string, string>>({});

  readonly isEditable = computed(() => {
    const sc = this.stockCount();
    if (!sc) {
      return false;
    }
    const editableStatus = sc.status === 'draft' || sc.status === 'submitted';
    return editableStatus && this.permissionService.can('stock', 'edit');
  });

  readonly canSubmit = computed(() => {
    const sc = this.stockCount();
    return Boolean(
      sc &&
        sc.status === 'draft' &&
        this.permissionService.can('stock', 'edit'),
    );
  });

  readonly canApprove = computed(() => {
    const sc = this.stockCount();
    if (!sc || (sc.status !== 'draft' && sc.status !== 'submitted')) {
      return false;
    }
    return (
      this.permissionService.isOwner() ||
      this.permissionService.can('stock', 'edit')
    );
  });

  readonly canCancel = computed(() => {
    const sc = this.stockCount();
    return Boolean(
      sc &&
        (sc.status === 'draft' || sc.status === 'submitted') &&
        this.permissionService.can('stock', 'cancel'),
    );
  });

  readonly filteredLines = computed(() => {
    const sc = this.stockCount();
    if (!sc) {
      return [];
    }
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) {
      return sc.lines;
    }
    return sc.lines.filter((line) => {
      const lotNo = this.getLotNumber(line).toLowerCase();
      const prodName = this.getProductName(line).toLowerCase();
      const size = this.getSizeLabel(line).toLowerCase();
      return (
        lotNo.includes(term) || prodName.includes(term) || size.includes(term)
      );
    });
  });

  readonly totalLotsCount = computed(
    () => this.stockCount()?.lines.length ?? 0,
  );

  readonly countedLotsCount = computed(() => {
    const lines = this.stockCount()?.lines ?? [];
    return lines.filter((l) => l.countedQty !== null && l.countedQty !== undefined).length;
  });

  readonly differenceLotsCount = computed(() => {
    const lines = this.stockCount()?.lines ?? [];
    return lines.filter((l) => l.difference !== null && l.difference !== 0).length;
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.countId.set(id);
    if (!id) {
      void this.router.navigate(['/stock/counts']);
      return;
    }
    this.loadDetail(id);
  }

  goBack(): void {
    void this.router.navigate(['/stock/counts']);
  }

  toggleScanner(): void {
    this.scannerOpen.update((v) => !v);
  }

  onBarcodeScanned(code: string): void {
    const trimmed = code.trim();
    if (!trimmed) {
      return;
    }

    this.stockInsightService
      .getLotByBarcode(trimmed)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (res.success && res.data?._id) {
            this.activateLotRow(res.data._id, res.data.lotNumber);
          } else {
            this.tryLocalLotMatch(trimmed);
          }
        },
        error: () => {
          this.tryLocalLotMatch(trimmed);
        },
      });
  }

  onDraftQtyChange(line: StockCountLineItem, value: string): void {
    const lotId = this.getLotId(line);
    if (!lotId) {
      return;
    }
    this.draftCounts.update((curr) => ({ ...curr, [lotId]: value }));
  }

  saveLineQty(line: StockCountLineItem): void {
    if (!this.isEditable()) {
      return;
    }
    const lotId = this.getLotId(line);
    if (!lotId) {
      return;
    }

    const raw = (this.draftCounts()[lotId] ?? '').trim();
    if (raw === '') {
      return;
    }

    const parsed = Number(raw);
    if (!Number.isInteger(parsed) || parsed < 0) {
      this.uiService.error('Counted quantity must be a whole number (0 or more)');
      this.syncDraftFromCount(this.stockCount());
      return;
    }

    if (line.countedQty === parsed) {
      return;
    }

    this.savingLotId.set(lotId);
    this.stockCountService
      .updateLine(this.countId(), { lot: lotId, countedQty: parsed })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.savingLotId.set(null);
          if (res.success && res.data) {
            this.applyCountUpdate(res.data);
          } else {
            this.uiService.error(res.message || 'Could not update line');
          }
        },
        error: (err: { error?: { message?: string } }) => {
          this.savingLotId.set(null);
          this.uiService.error(
            err?.error?.message || 'Failed to update counted quantity',
          );
          this.syncDraftFromCount(this.stockCount());
        },
      });
  }

  submitCount(): void {
    const sc = this.stockCount();
    if (!sc || !this.canSubmit() || this.busy()) {
      return;
    }

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: `Submit ${sc.countNo}?`,
        message:
          'Mark this physical count as submitted for review and approval.',
        confirmLabel: 'Submit count',
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((confirmed: boolean | undefined) => {
        if (!confirmed) {
          return;
        }
        this.busy.set(true);
        this.stockCountService
          .submit(sc._id)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              this.busy.set(false);
              if (res.success) {
                this.uiService.success(res.message || 'Stock count submitted');
                this.loadDetail(sc._id);
              } else {
                this.uiService.error(res.message || 'Could not submit count');
              }
            },
            error: (err: { error?: { message?: string } }) => {
              this.busy.set(false);
              this.uiService.error(
                err?.error?.message || 'Failed to submit stock count',
              );
            },
          });
      });
  }

  approveCount(): void {
    const sc = this.stockCount();
    if (!sc || !this.canApprove() || this.busy()) {
      return;
    }

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: `Approve ${sc.countNo}?`,
        message:
          'Approving will post stock adjustment movements for all non-zero differences and update lot balances.',
        confirmLabel: 'Approve & post adjustments',
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((confirmed: boolean | undefined) => {
        if (!confirmed) {
          return;
        }
        this.busy.set(true);
        this.stockCountService
          .approve(sc._id)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              this.busy.set(false);
              if (res.success) {
                this.uiService.success(
                  res.message || 'Stock count approved and adjustments posted',
                );
                this.loadDetail(sc._id);
              } else {
                this.uiService.error(res.message || 'Could not approve count');
              }
            },
            error: (err: { error?: { message?: string } }) => {
              this.busy.set(false);
              this.uiService.error(
                err?.error?.message || 'Failed to approve stock count',
              );
            },
          });
      });
  }

  cancelCount(): void {
    const sc = this.stockCount();
    if (!sc || !this.canCancel() || this.busy()) {
      return;
    }

    const dialogRef = this.dialog.open(StockCountCancelDialogComponent, {
      data: { countNo: sc.countNo },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result: StockCountCancelDialogResult | null | undefined) => {
        if (!result?.reason) {
          return;
        }
        this.busy.set(true);
        this.stockCountService
          .cancel(sc._id, { reason: result.reason })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              this.busy.set(false);
              if (res.success) {
                this.uiService.success(res.message || 'Stock count cancelled');
                this.loadDetail(sc._id);
              } else {
                this.uiService.error(res.message || 'Could not cancel count');
              }
            },
            error: (err: { error?: { message?: string } }) => {
              this.busy.set(false);
              this.uiService.error(
                err?.error?.message || 'Failed to cancel stock count',
              );
            },
          });
      });
  }

  getLotId(line: StockCountLineItem): string {
    return typeof line.lot === 'string' ? line.lot : line.lot?._id ?? '';
  }

  getLotNumber(line: StockCountLineItem): string {
    if (typeof line.lot === 'object' && line.lot) {
      return line.lot.lotNumber || '—';
    }
    const id = this.getLotId(line);
    return this.warehouseLotsById().get(id)?.lotNumber || '—';
  }

  getProductName(line: StockCountLineItem): string {
    const lotObj = typeof line.lot === 'object' ? line.lot : null;
    if (lotObj && typeof lotObj.product === 'object' && lotObj.product) {
      return (lotObj.product as StockPopulatedProduct).name;
    }
    const id = this.getLotId(line);
    const enriched = this.warehouseLotsById().get(id);
    if (enriched && typeof enriched.product === 'object' && enriched.product) {
      return (enriched.product as StockPopulatedProduct).name;
    }
    const prodId =
      typeof lotObj?.product === 'string'
        ? lotObj.product
        : typeof enriched?.product === 'string'
          ? enriched.product
          : '';
    return (prodId ? this.productsById().get(prodId)?.name : undefined) ?? '—';
  }

  getSizeLabel(line: StockCountLineItem): string {
    const lotObj = typeof line.lot === 'object' ? line.lot : null;
    if (lotObj && typeof lotObj.variant === 'object' && lotObj.variant) {
      const v = lotObj.variant as StockPopulatedVariant;
      return v.sizeLabel || v.name || '—';
    }
    const id = this.getLotId(line);
    const enriched = this.warehouseLotsById().get(id);
    if (enriched && typeof enriched.variant === 'object' && enriched.variant) {
      const v = enriched.variant as StockPopulatedVariant;
      return v.sizeLabel || v.name || '—';
    }
    return '—';
  }

  getExpiry(line: StockCountLineItem): string {
    const lotObj = typeof line.lot === 'object' ? line.lot : null;
    const exp =
      lotObj?.lotFields?.expiryDate ??
      this.warehouseLotsById().get(this.getLotId(line))?.lotFields?.expiryDate;
    return formatDateDMY(exp) || '—';
  }

  getDisplayDifference(line: StockCountLineItem): number | null {
    const lotId = this.getLotId(line);
    const raw = this.draftCounts()[lotId];
    if (this.isEditable() && raw !== undefined && raw.trim() !== '') {
      const parsed = Number(raw);
      if (Number.isInteger(parsed) && parsed >= 0) {
        return parsed - line.systemQty;
      }
    }
    return line.difference;
  }

  hasNonZeroDifference(line: StockCountLineItem): boolean {
    const diff = this.getDisplayDifference(line);
    return diff !== null && diff !== 0;
  }

  formatDifference(diff: number | null): string {
    if (diff === null || diff === undefined) {
      return '—';
    }
    if (diff > 0) {
      return `+${diff}`;
    }
    return String(diff);
  }

  getStatusLabel(status: StockCountStatus): string {
    return getStockCountStatusLabel(status);
  }

  getStatusTone(status: StockCountStatus) {
    return getStockCountStatusTone(status);
  }

  getWarehouseName(sc: StockCountItem): string {
    return getStockCountWarehouseName(sc.warehouse);
  }

  getUserName(user: StockCountItem['createdBy']): string {
    return getStockCountUserName(user);
  }

  private loadDetail(id: string): void {
    this.loading.set(true);
    forkJoin({
      count: this.stockCountService.getById(id),
      products: this.productService.getAllProducts({ pageSize: 200 }),
      lots: this.stockService.getAllLots({ pageSize: 200 }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ count, products, lots }) => {
          this.loading.set(false);
          const prodMap = new Map<string, ProductItem>();
          for (const p of products.data ?? []) {
            prodMap.set(p._id, p);
          }
          this.productsById.set(prodMap);

          const lotMap = new Map<string, StockLotItem>();
          for (const l of lots.data ?? []) {
            lotMap.set(l._id, l);
          }
          this.warehouseLotsById.set(lotMap);

          if (count.success && count.data) {
            this.stockCount.set(count.data);
            this.syncDraftFromCount(count.data);
          } else {
            this.uiService.error(count.message || 'Stock count not found');
            void this.router.navigate(['/stock/counts']);
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load stock count');
          void this.router.navigate(['/stock/counts']);
        },
      });
  }

  private applyCountUpdate(updated: StockCountItem): void {
    const prev = this.stockCount();
    if (!prev) {
      this.stockCount.set(updated);
      this.syncDraftFromCount(updated);
      return;
    }

    // Preserve populated lot objects if updateLine returned unpopulated lot IDs
    const prevLotById = new Map<string, StockCountPopulatedLot>();
    for (const l of prev.lines) {
      if (typeof l.lot === 'object' && l.lot) {
        prevLotById.set(l.lot._id, l.lot);
      }
    }

    const mergedLines = updated.lines.map((line) => {
      if (typeof line.lot === 'string' && prevLotById.has(line.lot)) {
        return { ...line, lot: prevLotById.get(line.lot)! };
      }
      return line;
    });

    const merged: StockCountItem = {
      ...prev,
      ...updated,
      warehouse:
        typeof updated.warehouse === 'object' ? updated.warehouse : prev.warehouse,
      lines: mergedLines,
    };
    this.stockCount.set(merged);
    this.syncDraftFromCount(merged);
  }

  private syncDraftFromCount(sc: StockCountItem | null): void {
    if (!sc) {
      return;
    }
    const next: Record<string, string> = {};
    for (const line of sc.lines) {
      const lotId = this.getLotId(line);
      if (lotId) {
        next[lotId] =
          line.countedQty !== null && line.countedQty !== undefined
            ? String(line.countedQty)
            : '';
      }
    }
    this.draftCounts.set(next);
  }

  private tryLocalLotMatch(code: string): void {
    const sc = this.stockCount();
    if (!sc) {
      return;
    }
    const lower = code.toLowerCase();
    const match = sc.lines.find((line) => {
      const lotObj = typeof line.lot === 'object' ? line.lot : null;
      const lotNo = this.getLotNumber(line).toLowerCase();
      const barcode = (
        lotObj?.lotFields?.barcode ||
        lotObj?.barcode ||
        ''
      ).toLowerCase();
      return lotNo === lower || barcode === lower;
    });

    if (match) {
      this.activateLotRow(this.getLotId(match), this.getLotNumber(match));
    } else {
      this.uiService.error(`No lot found for barcode "${code}" in this count`);
    }
  }

  private activateLotRow(lotId: string, lotNumber?: string): void {
    const sc = this.stockCount();
    if (!sc) {
      return;
    }
    const exists = sc.lines.some((l) => this.getLotId(l) === lotId);
    if (!exists) {
      this.uiService.error(
        `Lot ${lotNumber || lotId} is not in this warehouse count`,
      );
      return;
    }

    this.searchTerm.set('');
    this.activeLotId.set(lotId);
    this.uiService.success(`Active lot: ${lotNumber || lotId}`);

    setTimeout(() => {
      const inputEl = this.qtyInputs?.find(
        (el) => el.nativeElement.dataset['lotId'] === lotId,
      )?.nativeElement;
      if (inputEl) {
        inputEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        inputEl.focus();
        inputEl.select();
      }
    }, 50);
  }
}
