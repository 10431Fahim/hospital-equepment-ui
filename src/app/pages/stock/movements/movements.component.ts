import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ArrowLeft, LucideAngularModule } from 'lucide-angular';
import { formatDateDMY } from '../../../core/utils/money.util';
import {
  FilterStockMovementsPayload,
  StockLotItem,
  StockMovementItem,
  StockMovementType,
} from '../../../interfaces/common/stock.interface';
import { StockService } from '../../../services/common/stock.service';
import { UiService } from '../../../services/core/ui.service';
import {
  BadgeComponent,
  BadgeTone,
  ButtonComponent,
  DataTableColumn,
  DataTableComponent,
  FilterRowComponent,
  FilterRowState,
  FilterSelectConfig,
  PageChangeEvent,
  PageHeaderComponent,
  PaginationComponent,
} from '../../../shared/ui';

const MOVEMENT_TYPE_LABELS: Record<StockMovementType, string> = {
  opening: 'Opening',
  'purchase-in': 'Purchase in',
  'case-out': 'Case out',
  'sales-return-in': 'Sales return',
  'purchase-return-out': 'Purchase return',
  'write-off': 'Write-off',
  'transfer-out': 'Transfer out',
  'transfer-in': 'Transfer in',
  adjustment: 'Adjustment',
};

const MOVEMENT_TYPE_TONES: Record<StockMovementType, BadgeTone> = {
  opening: 'accent',
  'purchase-in': 'positive',
  'case-out': 'warning',
  'sales-return-in': 'positive',
  'purchase-return-out': 'warning',
  'write-off': 'danger',
  'transfer-out': 'neutral',
  'transfer-in': 'accent',
  adjustment: 'neutral',
};

@Component({
  selector: 'app-movements',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    FilterRowComponent,
    DataTableComponent,
    PaginationComponent,
    BadgeComponent,
  ],
  templateUrl: './movements.component.html',
  styleUrl: './movements.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovementsComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly stockService = inject(StockService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;

  @ViewChild('typeTpl', { static: true })
  typeTpl!: NonNullable<DataTableColumn<StockMovementItem>['cellTemplate']>;

  @ViewChild('qtyTpl', { static: true })
  qtyTpl!: NonNullable<DataTableColumn<StockMovementItem>['cellTemplate']>;

  @ViewChild('docTpl', { static: true })
  docTpl!: NonNullable<DataTableColumn<StockMovementItem>['cellTemplate']>;

  readonly rows = signal<StockMovementItem[]>([]);
  readonly lots = signal<StockLotItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(25);
  readonly totalCount = signal(0);

  private search = '';
  private lotFilter = '';
  private typeFilter: StockMovementType | '' = '';
  private refModuleFilter = '';
  private startDate = '';
  private endDate = '';

  readonly filterSelects = computed<FilterSelectConfig[]>(() => [
    {
      key: 'lot',
      label: 'Lot',
      placeholder: 'All lots',
      value: this.lotFilter,
      options: [...this.lots()]
        .sort((a, b) => a.lotNumber.localeCompare(b.lotNumber))
        .map((l) => ({ label: l.lotNumber, value: l._id })),
    },
    {
      key: 'type',
      label: 'Type',
      placeholder: 'All types',
      value: this.typeFilter,
      options: Object.entries(MOVEMENT_TYPE_LABELS).map(([value, label]) => ({
        label,
        value,
      })),
    },
    {
      key: 'refModule',
      label: 'Document',
      placeholder: 'All documents',
      value: this.refModuleFilter,
      options: [
        { label: 'Opening stock', value: 'opening' },
        { label: 'Purchase receipt', value: 'purchase-receipt' },
        { label: 'Purchase return', value: 'purchase-return' },
        { label: 'Sales case', value: 'sales-case' },
        { label: 'Sales return', value: 'sales-return' },
        { label: 'Write-off', value: 'write-off' },
        { label: 'Stock transfer', value: 'stock-transfer' },
        { label: 'Stock count', value: 'stock-count' },
      ],
    },
  ]);

  columns: DataTableColumn<StockMovementItem>[] = [];

  ngOnInit(): void {
    this.columns = [
      {
        key: 'date',
        label: 'Date',
        type: 'date',
        formatter: (row) => formatDateDMY(row.date || row.createdAt),
      },
      {
        key: 'lot',
        label: 'Lot',
        formatter: (row) => this.getLotNumber(row),
      },
      {
        key: 'type',
        label: 'Type',
        cellTemplate: this.typeTpl,
      },
      {
        key: 'quantity',
        label: 'Quantity',
        type: 'number',
        align: 'right',
        cellTemplate: this.qtyTpl,
      },
      {
        key: 'document',
        label: 'Document',
        cellTemplate: this.docTpl,
      },
      {
        key: 'warehouse',
        label: 'Warehouse',
        hideOnMobile: true,
        formatter: (row) => this.getWarehouseName(row) || '—',
      },
      {
        key: 'createdBy',
        label: 'By',
        hideOnMobile: true,
        formatter: (row) => this.getCreatedByName(row) || '—',
      },
      {
        key: 'note',
        label: 'Note',
        hideOnMobile: true,
        formatter: (row) => row.note || '—',
      },
    ];

    this.route.queryParams
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        this.lotFilter = params['lot'] || '';
        this.currentPage.set(1);
        this.loadMovements();
      });

    this.loadLotsLookup();
  }

  private loadLotsLookup(): void {
    this.stockService
      .getAllLots({ page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => this.lots.set(res.data ?? []),
      });
  }

  loadMovements(): void {
    this.loading.set(true);
    const filter: FilterStockMovementsPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };
    if (this.lotFilter) {
      filter.lot = this.lotFilter;
    }
    if (this.typeFilter) {
      filter.type = this.typeFilter;
    }
    if (this.refModuleFilter) {
      filter.refModule = this.refModuleFilter;
    }
    if (this.startDate) {
      filter.startDate = this.startDate;
    }
    if (this.endDate) {
      filter.endDate = this.endDate;
    }
    if (this.search) {
      filter.search = this.search;
    }

    this.stockService
      .getMovements(filter)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? 0);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Failed to load stock movements');
        },
      });
  }

  onFiltersChanged(state: FilterRowState): void {
    this.search = state.search.trim();
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.lotFilter = state.selectValues['lot'] ?? '';
    this.typeFilter = (state.selectValues['type'] ?? '') as StockMovementType | '';
    this.refModuleFilter = state.selectValues['refModule'] ?? '';
    this.currentPage.set(1);
    this.loadMovements();
  }

  onPageChanged(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadMovements();
  }

  goBack(): void {
    this.router.navigate(['/stock/lots']);
  }

  getTypeLabel(type: StockMovementType): string {
    return MOVEMENT_TYPE_LABELS[type] ?? type;
  }

  getTypeTone(type: StockMovementType): BadgeTone {
    return MOVEMENT_TYPE_TONES[type] ?? 'neutral';
  }

  formatSignedQty(qty: number): string {
    const num = Number(qty) || 0;
    return num > 0 ? `+${num}` : `${num}`;
  }

  getLotNumber(row: StockMovementItem): string {
    if (typeof row.lot === 'object' && row.lot) {
      return row.lot.lotNumber || '—';
    }
    return '—';
  }

  getWarehouseName(row: StockMovementItem): string {
    if (typeof row.warehouse === 'object' && row.warehouse) {
      return row.warehouse.name;
    }
    return '';
  }

  getCreatedByName(row: StockMovementItem): string {
    if (typeof row.createdBy === 'object' && row.createdBy) {
      return row.createdBy.name || row.createdBy.username || '';
    }
    return '';
  }
}
