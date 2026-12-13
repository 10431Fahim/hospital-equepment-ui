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
import { Router } from '@angular/router';
import { ArrowLeft, LucideAngularModule, Plus, Trash2 } from 'lucide-angular';
import { forkJoin } from 'rxjs';
import {
  ProductItem,
  ProductVariantItem,
} from '../../../interfaces/common/product.interface';
import { WarehouseItem } from '../../../interfaces/common/setup.interface';
import {
  AddOpeningStockPayload,
  OpeningStockLinePayload,
} from '../../../interfaces/common/stock.interface';
import { ProductService } from '../../../services/common/product.service';
import { SetupService } from '../../../services/common/setup.service';
import { StockService } from '../../../services/common/stock.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  ButtonComponent,
  DateInputComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

export interface OpeningStockDraftLine {
  uid: number;
  product: string;
  variant: string;
  lotNumber: string;
  expiryDate: string;
  quantity: string;
  unitCost: string;
  warehouse: string;
}

@Component({
  selector: 'app-opening-stock',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DateInputComponent,
    TakaPipe,
  ],
  templateUrl: './opening-stock.component.html',
  styleUrl: './opening-stock.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OpeningStockComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly stockService = inject(StockService);
  private readonly productService = inject(ProductService);
  private readonly setupService = inject(SetupService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PlusIcon = Plus;
  readonly Trash2Icon = Trash2;

  private nextUid = 1;

  readonly products = signal<ProductItem[]>([]);
  readonly warehouses = signal<WarehouseItem[]>([]);
  readonly variantsByProduct = signal<Record<string, ProductVariantItem[]>>({});
  readonly loadingLookups = signal(false);
  readonly saving = signal(false);
  readonly errorMessage = signal('');

  readonly date = signal(new Date().toISOString().slice(0, 10));
  readonly defaultWarehouse = signal('');
  readonly note = signal('');
  readonly lines = signal<OpeningStockDraftLine[]>([this.createEmptyLine()]);

  readonly productOptions = computed<SelectOption<string>[]>(() =>
    [...this.products()]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((p) => ({ label: p.name, value: p._id })),
  );

  readonly warehouseOptions = computed<SelectOption<string>[]>(() =>
    [...this.warehouses()]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((w) => ({ label: w.name, value: w._id })),
  );

  readonly totalQuantity = computed(() =>
    this.lines().reduce((sum, l) => sum + (Number(l.quantity) || 0), 0),
  );

  readonly totalValue = computed(() =>
    this.lines().reduce(
      (sum, l) => sum + (Number(l.quantity) || 0) * (Number(l.unitCost) || 0),
      0,
    ),
  );

  ngOnInit(): void {
    this.loadLookups();
  }

  private createEmptyLine(): OpeningStockDraftLine {
    return {
      uid: this.nextUid++,
      product: '',
      variant: '',
      lotNumber: '',
      expiryDate: '',
      quantity: '1',
      unitCost: '0',
      warehouse: this.defaultWarehouse ? this.defaultWarehouse() : '',
    };
  }

  private loadLookups(): void {
    this.loadingLookups.set(true);
    forkJoin({
      products: this.productService.getAllProducts({
        isActive: true,
        pageSize: 200,
      }),
      warehouses: this.setupService.getWarehouses({ pageSize: 100 }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ products, warehouses }) => {
          this.products.set(products.data ?? []);
          const whList = warehouses.data ?? [];
          this.warehouses.set(whList);
          if (whList.length === 1) {
            this.defaultWarehouse.set(whList[0]._id);
            this.lines.update((curr) =>
              curr.map((l) => (l.warehouse ? l : { ...l, warehouse: whList[0]._id })),
            );
          }
          this.loadingLookups.set(false);
        },
        error: () => {
          this.loadingLookups.set(false);
          this.uiService.error('Failed to load products or warehouses');
        },
      });
  }

  onDefaultWarehouseChange(warehouseId: string): void {
    this.defaultWarehouse.set(warehouseId);
    this.lines.update((curr) =>
      curr.map((l) => (l.warehouse ? l : { ...l, warehouse: warehouseId })),
    );
  }

  onProductChange(uid: number, productId: string): void {
    this.lines.update((curr) =>
      curr.map((l) => (l.uid === uid ? { ...l, product: productId, variant: '' } : l)),
    );

    if (productId && !this.variantsByProduct()[productId]) {
      this.productService
        .getVariantsByProduct(productId, { isActive: true, pageSize: 100 })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res) => {
            this.variantsByProduct.update((map) => ({
              ...map,
              [productId]: res.data ?? [],
            }));
          },
        });
    }
  }

  updateLine(
    uid: number,
    patch: Partial<Omit<OpeningStockDraftLine, 'uid'>>,
  ): void {
    this.lines.update((curr) =>
      curr.map((l) => (l.uid === uid ? { ...l, ...patch } : l)),
    );
  }

  getVariantOptions(productId: string): SelectOption<string>[] {
    if (!productId) {
      return [];
    }
    const list = this.variantsByProduct()[productId] ?? [];
    return list.map((v) => ({
      label: v.sizeLabel || v.sku || 'Default',
      value: v._id,
    }));
  }

  getLineTotal(line: OpeningStockDraftLine): number {
    return (Number(line.quantity) || 0) * (Number(line.unitCost) || 0);
  }

  addLine(): void {
    this.lines.update((curr) => [...curr, this.createEmptyLine()]);
  }

  removeLine(uid: number): void {
    if (this.lines().length <= 1) {
      return;
    }
    this.lines.update((curr) => curr.filter((l) => l.uid !== uid));
  }

  goBack(): void {
    this.router.navigate(['/stock/lots']);
  }

  submit(): void {
    this.errorMessage.set('');
    const draftLines = this.lines();
    if (draftLines.length === 0) {
      this.errorMessage.set('Add at least one opening stock line.');
      return;
    }

    const payloadLines: OpeningStockLinePayload[] = [];
    for (let i = 0; i < draftLines.length; i++) {
      const line = draftLines[i];
      const rowNum = i + 1;
      if (!line.product) {
        this.errorMessage.set(`Line ${rowNum}: Product is required.`);
        return;
      }
      if (!line.lotNumber.trim()) {
        this.errorMessage.set(`Line ${rowNum}: Lot number is required.`);
        return;
      }
      const qty = Math.floor(Number(line.quantity));
      if (!Number.isFinite(qty) || qty < 1) {
        this.errorMessage.set(`Line ${rowNum}: Quantity must be at least 1.`);
        return;
      }
      const cost = Math.round(Number(line.unitCost));
      if (!Number.isFinite(cost) || cost < 0) {
        this.errorMessage.set(`Line ${rowNum}: Unit cost must be 0 or greater.`);
        return;
      }
      const wh = line.warehouse || this.defaultWarehouse();
      if (!wh) {
        this.errorMessage.set(`Line ${rowNum}: Warehouse is required.`);
        return;
      }

      payloadLines.push({
        product: line.product,
        variant: line.variant || null,
        warehouse: wh,
        lotNumber: line.lotNumber.trim(),
        lotFields: line.expiryDate ? { expiryDate: line.expiryDate } : undefined,
        quantity: qty,
        unitCost: cost,
      });
    }

    const payload: AddOpeningStockPayload = {
      date: this.date() || undefined,
      warehouse: this.defaultWarehouse() || undefined,
      note: this.note().trim() || undefined,
      lines: payloadLines,
    };

    this.saving.set(true);
    this.stockService
      .addOpeningStock(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.saving.set(false);
          this.uiService.success('Opening stock saved successfully');
          this.router.navigate(['/stock/lots']);
        },
        error: (err) => {
          this.saving.set(false);
          const msg =
            err?.error?.message || 'Failed to save opening stock. Please check your entries.';
          this.errorMessage.set(Array.isArray(msg) ? msg.join(', ') : String(msg));
        },
      });
  }
}
