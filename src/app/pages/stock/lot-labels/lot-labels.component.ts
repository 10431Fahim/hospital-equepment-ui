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
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  ArrowLeft,
  CheckSquare,
  LucideAngularModule,
  Printer,
  Square,
} from 'lucide-angular';
import { forkJoin } from 'rxjs';
import { formatDateDMY } from '../../../core/utils/money.util';
import { ProductItem } from '../../../interfaces/common/product.interface';
import { WarehouseItem } from '../../../interfaces/common/setup.interface';
import {
  StockLotItem,
  StockPopulatedProduct,
  StockPopulatedVariant,
  StockPopulatedWarehouse,
} from '../../../interfaces/common/stock.interface';
import { ProductService } from '../../../services/common/product.service';
import { SetupService } from '../../../services/common/setup.service';
import { StockService } from '../../../services/common/stock.service';
import { UiService } from '../../../services/core/ui.service';
import { ButtonComponent, PageHeaderComponent } from '../../../shared/ui';

export interface PrintableLotLabel {
  key: string;
  lotId: string;
  productName: string;
  sizeLabel: string;
  lotNumber: string;
  expiryText: string;
  barcodeText: string;
  bars: Array<{ x: number; w: number }>;
}

@Component({
  selector: 'app-lot-labels',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
  ],
  templateUrl: './lot-labels.component.html',
  styleUrl: './lot-labels.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LotLabelsComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly stockService = inject(StockService);
  private readonly productService = inject(ProductService);
  private readonly setupService = inject(SetupService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PrinterIcon = Printer;
  readonly CheckSquareIcon = CheckSquare;
  readonly SquareIcon = Square;

  readonly loading = signal(false);
  readonly lots = signal<StockLotItem[]>([]);
  readonly products = signal<ProductItem[]>([]);
  readonly warehouses = signal<WarehouseItem[]>([]);
  readonly search = signal('');
  readonly warehouseFilter = signal('');
  readonly selectedCopies = signal<Record<string, number>>({});

  private readonly productById = computed(() => {
    const map = new Map<string, ProductItem>();
    for (const p of this.products()) {
      map.set(p._id, p);
    }
    return map;
  });

  readonly filteredLots = computed(() => {
    const term = this.search().trim().toLowerCase();
    const wh = this.warehouseFilter();
    return this.lots().filter((lot) => {
      if (wh) {
        const lotWh =
          typeof lot.warehouse === 'string'
            ? lot.warehouse
            : lot.warehouse?._id ?? '';
        if (lotWh !== wh) {
          return false;
        }
      }
      if (!term) {
        return true;
      }
      const lotNo = (lot.lotNumber ?? '').toLowerCase();
      const prodName = this.getProductName(lot).toLowerCase();
      const size = this.getSizeLabel(lot).toLowerCase();
      const barcode = this.getBarcodeText(lot).toLowerCase();
      return (
        lotNo.includes(term) ||
        prodName.includes(term) ||
        size.includes(term) ||
        barcode.includes(term)
      );
    });
  });

  readonly selectedLotCount = computed(
    () => Object.keys(this.selectedCopies()).length,
  );

  readonly previewLabels = computed<PrintableLotLabel[]>(() => {
    const copiesMap = this.selectedCopies();
    const lotById = new Map<string, StockLotItem>();
    for (const l of this.lots()) {
      lotById.set(l._id, l);
    }

    const result: PrintableLotLabel[] = [];
    for (const [lotId, rawCopies] of Object.entries(copiesMap)) {
      const lot = lotById.get(lotId);
      if (!lot) {
        continue;
      }
      const copies = Math.max(1, Math.min(50, Math.floor(rawCopies || 1)));
      const barcodeText = this.getBarcodeText(lot);
      const bars = this.buildBarcodeBars(barcodeText);
      const productName = this.getProductName(lot);
      const sizeLabel = this.getSizeLabel(lot) || 'Standard';
      const expiryText = formatDateDMY(lot.lotFields?.expiryDate) || 'No expiry';

      for (let i = 0; i < copies; i++) {
        result.push({
          key: `${lot._id}-${i}`,
          lotId: lot._id,
          productName,
          sizeLabel,
          lotNumber: lot.lotNumber,
          expiryText,
          barcodeText,
          bars,
        });
      }
    }
    return result;
  });

  ngOnInit(): void {
    this.loadData();
  }

  goBack(): void {
    void this.router.navigate(['/stock/lots']);
  }

  isSelected(lotId: string): boolean {
    return lotId in this.selectedCopies();
  }

  toggleLot(lot: StockLotItem): void {
    this.selectedCopies.update((curr) => {
      const next = { ...curr };
      if (lot._id in next) {
        delete next[lot._id];
      } else {
        next[lot._id] = 1;
      }
      return next;
    });
  }

  setCopies(lotId: string, value: string | number): void {
    const parsed = Math.max(1, Math.min(50, Math.floor(Number(value) || 1)));
    this.selectedCopies.update((curr) => ({ ...curr, [lotId]: parsed }));
  }

  selectAllVisible(): void {
    const visible = this.filteredLots();
    this.selectedCopies.update((curr) => {
      const next = { ...curr };
      for (const lot of visible) {
        if (!(lot._id in next)) {
          next[lot._id] = 1;
        }
      }
      return next;
    });
  }

  clearSelection(): void {
    this.selectedCopies.set({});
  }

  printLabels(): void {
    if (this.previewLabels().length === 0) {
      this.uiService.error('Select at least one lot to print');
      return;
    }
    window.print();
  }

  getProductName(lot: StockLotItem): string {
    if (typeof lot.product === 'object' && lot.product) {
      return (lot.product as StockPopulatedProduct).name;
    }
    return (
      (typeof lot.product === 'string'
        ? this.productById().get(lot.product)?.name
        : undefined) ?? '—'
    );
  }

  getSizeLabel(lot: StockLotItem): string {
    if (typeof lot.variant === 'object' && lot.variant) {
      const v = lot.variant as StockPopulatedVariant;
      return v.sizeLabel || v.name || '';
    }
    return '';
  }

  getWarehouseName(lot: StockLotItem): string {
    if (typeof lot.warehouse === 'object' && lot.warehouse) {
      return (lot.warehouse as StockPopulatedWarehouse).name;
    }
    return '—';
  }

  getExpiry(lot: StockLotItem): string {
    return formatDateDMY(lot.lotFields?.expiryDate) || '—';
  }

  getBarcodeText(lot: StockLotItem): string {
    return lot.lotFields?.barcode || lot.barcode || lot.lotNumber || lot._id;
  }

  private loadData(): void {
    this.loading.set(true);
    forkJoin({
      lots: this.stockService.getAllLots({ page: 1, pageSize: 200 }),
      products: this.productService.getAllProducts({ pageSize: 200 }),
      warehouses: this.setupService.getWarehouses({ pageSize: 100 }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ lots, products, warehouses }) => {
          this.loading.set(false);
          this.lots.set(lots.data ?? []);
          this.products.set(products.data ?? []);
          this.warehouses.set(warehouses.data ?? []);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Failed to load lots for label printing');
        },
      });
  }

  private buildBarcodeBars(code: string): Array<{ x: number; w: number }> {
    const bars: Array<{ x: number; w: number }> = [];
    let x = 2;
    // Start guard
    bars.push({ x, w: 2 }, { x: x + 4, w: 1 });
    x += 7;

    for (let i = 0; i < code.length; i++) {
      const charCode = code.charCodeAt(i);
      const pattern = [
        (charCode % 3) + 1,
        ((charCode >> 2) % 2) + 1,
        ((charCode >> 4) % 3) + 1,
        ((charCode >> 6) % 2) + 1,
      ];
      for (let j = 0; j < pattern.length; j++) {
        const w = pattern[j];
        if (j % 2 === 0) {
          bars.push({ x, w });
        }
        x += w + 1;
      }
      if (x > 170) {
        break;
      }
    }

    // End guard
    bars.push({ x, w: 1 }, { x: x + 3, w: 2 });
    return bars;
  }
}
