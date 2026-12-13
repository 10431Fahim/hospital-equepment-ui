import { CommonModule, DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { formatTaka } from '../../../core/utils/money.util';
import {
  ReportPagination,
  TraceabilityMode,
  TraceabilityReportResult,
} from '../../../interfaces/common/report.interface';
import { PermissionService } from '../../../services/common/permission.service';
import { ReportService } from '../../../services/common/report.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  ButtonComponent,
  DataTableColumn,
  InputComponent,
  ReportPageComponent,
  ReportQueryState,
  ReportTotalItem,
  TabItem,
  TabsComponent,
} from '../../../shared/ui';

const TABS: TabItem[] = [
  { id: 'lot', label: 'By lot number' },
  { id: 'patient', label: 'By patient' },
];

@Component({
  selector: 'app-traceability',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    ReportPageComponent,
    InputComponent,
    ButtonComponent,
    TabsComponent,
    BadgeComponent,
    TakaPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Lot & patient traceability"
      subtitle="Full lifecycle trace of a lot (receipts, transfers, cases, returns, write-offs) or patient implant history"
      [showSearch]="false"
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [pagination]="pagination()"
      [exportDescriptor]="result()?.export ?? null"
      [exportFilename]="mode() === 'lot' ? 'lot-traceability-report' : 'patient-traceability-report'"
      [trackByKey]="mode() === 'lot' ? 'documentNo' : 'caseId'"
      [emptyTitle]="hasSearched() ? 'No trace records found' : 'Enter a lot number or patient query'"
      [emptyMessage]="emptyMessage()"
      (queryChange)="onQueryChange($event)"
    >
      @if (mode() === 'lot') {
        <div reportFilters class="report-filter-slot">
          <app-input
            label="Lot number"
            placeholder="e.g. LOT-2026-001"
            [value]="lotNumber()"
            (valueChange)="lotNumber.set($event)"
          />
        </div>
      } @else {
        <div reportFilters class="report-filter-slot">
          <app-input
            label="Patient name"
            placeholder="Search patient name..."
            [value]="patientName()"
            (valueChange)="patientName.set($event)"
          />
        </div>

        <div reportFilters class="report-filter-slot">
          <app-input
            label="Patient ID"
            placeholder="Search patient ID..."
            [value]="patientId()"
            (valueChange)="patientId.set($event)"
          />
        </div>
      }

      <div reportFilters class="trace-btn-wrap">
        <app-button variant="primary" size="sm" [loading]="loading()" (clicked)="runTrace()">
          Trace
        </app-button>
      </div>

      <div reportExtra class="tr-extra">
        <app-tabs
          [tabs]="tabs"
          [activeTab]="mode()"
          (tabChange)="onModeChange($event)"
        />

        @if (mode() === 'lot' && result()?.lot; as lot) {
          <div class="tr-lot-banner">
            <div class="tr-lot-banner__item">
              <span class="tr-lot-banner__label">Lot</span>
              <span class="tr-lot-banner__val">{{ lot.lotNumber }}</span>
            </div>
            <div class="tr-lot-banner__item">
              <span class="tr-lot-banner__label">Product</span>
              <span class="tr-lot-banner__val">{{ lot.product?.name ?? '—' }}</span>
            </div>
            <div class="tr-lot-banner__item">
              <span class="tr-lot-banner__label">Supplier</span>
              <span class="tr-lot-banner__val">{{ lot.supplier?.name ?? '—' }}</span>
            </div>
            <div class="tr-lot-banner__item">
              <span class="tr-lot-banner__label">Warehouse</span>
              <span class="tr-lot-banner__val">{{ lot.warehouse?.name ?? '—' }}</span>
            </div>
            <div class="tr-lot-banner__item">
              <span class="tr-lot-banner__label">Qty (Recv / Curr)</span>
              <span class="tr-lot-banner__val">
                {{ lot.receivedQty ?? 0 }} / {{ lot.currentQty ?? 0 }}
              </span>
            </div>
            @if (canSeeCost() && lot.landedUnitCost !== undefined) {
              <div class="tr-lot-banner__item">
                <span class="tr-lot-banner__label">Landed cost</span>
                <span class="tr-lot-banner__val">{{ lot.landedUnitCost | taka }}</span>
              </div>
            }
          </div>
        }
      </div>
    </app-report-page>

    <ng-template #dateTpl let-row>
      {{ row.date ? (row.date | date: 'dd MMM yyyy') : '—' }}
    </ng-template>

    <ng-template #typeTpl let-row>
      <app-badge tone="neutral">{{ row.type }}</app-badge>
    </ng-template>

    <ng-template #moneyTpl let-row let-col="column">
      {{ row[col.key] !== undefined && row[col.key] !== null ? (row[col.key] | taka) : '—' }}
    </ng-template>
  `,
  styles: [`
    .report-filter-slot {
      width: 210px;
      flex: 0 0 auto;
    }

    .trace-btn-wrap {
      display: flex;
      align-items: flex-end;
      padding-bottom: 2px;
    }

    .tr-extra {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .tr-lot-banner {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      padding: 12px 14px;
      background: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius-sm);
    }

    .tr-lot-banner__item {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .tr-lot-banner__label {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--color-muted);
    }

    .tr-lot-banner__val {
      font-size: 13px;
      font-weight: 600;
      color: var(--color-ink);
    }

    @media (max-width: 767px) {
      .report-filter-slot {
        width: 100%;
      }
    }
  `],
})
export class TraceabilityComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  @ViewChild('dateTpl', { static: true })
  dateTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  @ViewChild('typeTpl', { static: true })
  typeTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  @ViewChild('moneyTpl', { static: true })
  moneyTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());
  readonly tabs = TABS;
  readonly mode = signal<TraceabilityMode>('lot');
  readonly lotNumber = signal('');
  readonly patientName = signal('');
  readonly patientId = signal('');

  readonly loading = signal(false);
  readonly hasSearched = signal(false);
  readonly result = signal<TraceabilityReportResult | null>(null);

  private lastQuery: ReportQueryState = {
    from: '',
    to: '',
    search: '',
    sortBy: '',
    sortOrder: '',
    page: 1,
    pageSize: 50,
    preset: 'this_month',
  };

  readonly emptyMessage = computed(() =>
    this.hasSearched()
      ? 'No matching trace events or cases were found.'
      : this.mode() === 'lot'
        ? 'Enter a lot number above and click Trace.'
        : 'Enter a patient name or patient ID above and click Trace.',
  );

  readonly pagination = computed<ReportPagination | null>(() => {
    const res = this.result();
    if (!res) return null;
    return {
      page: res.page,
      pageSize: res.pageSize,
      totalCount: res.total,
      totalPages: res.totalPages,
    };
  });

  readonly totals = computed<ReportTotalItem[]>(() => {
    const res = this.result();
    if (!res) return [];
    if (res.mode === 'patient') {
      return [
        { label: 'Cases', value: String(res.summary['totalCases'] ?? 0) },
        { label: 'Implant lines', value: String(res.summary['totalLines'] ?? 0) },
      ];
    }
    return [
      { label: 'Events', value: String(res.total) },
    ];
  });

  readonly columns = computed<DataTableColumn<Record<string, unknown>>[]>(() => {
    if (this.mode() === 'patient') {
      const cols: DataTableColumn<Record<string, unknown>>[] = [
        { key: 'caseNo', label: 'Case No' },
        { key: 'date', label: 'Date', cellTemplate: this.dateTpl },
        { key: 'patientName', label: 'Patient' },
        { key: 'patientId', label: 'Patient ID' },
        { key: 'hospitalName', label: 'Hospital' },
        { key: 'doctorName', label: 'Doctor' },
        { key: 'productName', label: 'Product' },
        { key: 'sizeLabel', label: 'Size' },
        { key: 'lotNumber', label: 'Lot No' },
        { key: 'quantity', label: 'Qty', type: 'number' },
        { key: 'price', label: 'Price', type: 'money', cellTemplate: this.moneyTpl },
      ];
      if (this.canSeeCost()) {
        cols.push({
          key: 'costOfItems',
          label: 'Cost',
          type: 'money',
          cellTemplate: this.moneyTpl,
        });
      }
      return cols;
    }

    return [
      { key: 'type', label: 'Event', cellTemplate: this.typeTpl },
      { key: 'date', label: 'Date', cellTemplate: this.dateTpl },
      { key: 'documentNo', label: 'Document No' },
      { key: 'party', label: 'Party / Location' },
      { key: 'quantity', label: 'Qty', type: 'number' },
      { key: 'note', label: 'Note' },
    ];
  });

  onModeChange(tabId: string): void {
    this.mode.set(tabId as TraceabilityMode);
    this.result.set(null);
    this.hasSearched.set(false);
  }

  onQueryChange(query: ReportQueryState): void {
    this.lastQuery = query;
    if (this.hasSearched()) {
      this.fetchReport();
    }
  }

  runTrace(): void {
    if (this.mode() === 'lot' && !this.lotNumber().trim()) {
      this.uiService.info('Please enter a lot number to trace');
      return;
    }
    if (this.mode() === 'patient' && !this.patientName().trim() && !this.patientId().trim()) {
      this.uiService.info('Please enter a patient name or patient ID');
      return;
    }
    this.hasSearched.set(true);
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  private fetchReport(): void {
    this.loading.set(true);
    this.reportService
      .getTraceabilityReport({
        mode: this.mode(),
        lotNumber: this.mode() === 'lot' ? this.lotNumber().trim() || undefined : undefined,
        patientName: this.mode() === 'patient' ? this.patientName().trim() || undefined : undefined,
        patientId: this.mode() === 'patient' ? this.patientId().trim() || undefined : undefined,
        from: this.lastQuery.from || undefined,
        to: this.lastQuery.to || undefined,
        page: this.lastQuery.page,
        pageSize: this.lastQuery.pageSize,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.result.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? 'Failed to trace records');
        },
      });
  }
}
