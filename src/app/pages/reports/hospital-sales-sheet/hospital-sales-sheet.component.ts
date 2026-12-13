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
import { formatTaka } from '../../../core/utils/money.util';
import {
  HospitalSalesSheetResult,
  HospitalSalesSheetRow,
} from '../../../interfaces/common/report.interface';
import { HospitalService } from '../../../services/common/hospital.service';
import { ReportService } from '../../../services/common/report.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  DataTableColumn,
  ReportPageComponent,
  ReportQueryState,
  ReportTotalItem,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

type SalesSheetRowItem = HospitalSalesSheetRow & { _rowKey: string };

@Component({
  selector: 'app-hospital-sales-sheet',
  standalone: true,
  imports: [
    CommonModule,
    ReportPageComponent,
    SelectComponent,
    TakaPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Hospital sales sheet"
      subtitle="Line-by-line sales sheet and product totals for one hospital"
      searchPlaceholder="Search patient, doctor, product, or lot..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="result()?.pagination ?? null"
      [exportDescriptor]="result()?.export ?? null"
      [exportFilename]="exportFilename()"
      emptyTitle="No sales rows"
      [emptyMessage]="emptyMessage()"
      trackByKey="_rowKey"
      (queryChange)="onQueryChange($event)"
    >
      <div reportFilters class="report-filter-slot">
        <app-select
          label="Hospital"
          placeholder="Select hospital"
          [options]="hospitalOptions()"
          [value]="selectedHospital()"
          (valueChange)="onHospitalChange($event)"
        />
      </div>

      @if (productTotals().length > 0) {
        <section reportExtra class="sheet-product-totals" aria-label="Product totals">
          <div class="sheet-product-totals__header">Product totals (Excel header)</div>
          <div class="sheet-product-totals__grid">
            @for (item of productTotals(); track item.productId || item.productName) {
              <div class="sheet-product-card">
                <span class="sheet-product-card__name">{{ item.productName }}</span>
                <span class="sheet-product-card__meta">
                  <strong>{{ item.quantity }}</strong> pcs · {{ item.amount | taka }}
                </span>
              </div>
            }
          </div>
        </section>
      }
    </app-report-page>
  `,
  styles: [`
    .report-filter-slot {
      width: 220px;
      flex: 0 0 auto;
    }

    .sheet-product-totals {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
      padding: var(--space-3) var(--space-4);
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
    }

    .sheet-product-totals__header {
      font-size: 12px;
      font-weight: 600;
      color: var(--color-muted);
    }

    .sheet-product-totals__grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: var(--space-2);
    }

    .sheet-product-card {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: var(--space-2) var(--space-3);
      background-color: var(--color-page);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
    }

    .sheet-product-card__name {
      font-size: 12px;
      font-weight: 500;
      color: var(--color-ink);
    }

    .sheet-product-card__meta {
      font-size: 13px;
      color: var(--color-muted);
      font-variant-numeric: tabular-nums;
    }

    .sheet-product-card__meta strong {
      color: var(--color-ink);
    }

    @media (max-width: 767px) {
      .report-filter-slot {
        width: 100%;
        flex: 1 1 100%;
      }
    }
  `],
})
export class HospitalSalesSheetComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly hospitalService = inject(HospitalService);
  private readonly uiService = inject(UiService);

  readonly hospitalOptions = signal<SelectOption<string>[]>([]);
  readonly selectedHospital = signal('');
  readonly loading = signal(false);
  readonly result = signal<HospitalSalesSheetResult | null>(null);
  readonly sortBy = signal('date');
  readonly sortOrder = signal<'asc' | 'desc' | ''>('asc');

  private latestQuery: ReportQueryState | null = null;

  readonly rows = computed<SalesSheetRowItem[]>(() =>
    (this.result()?.rows ?? []).map((row, idx) => ({
      ...row,
      _rowKey: `${row.caseId}-${idx}`,
    })),
  );

  readonly productTotals = computed(
    () => this.result()?.headerTotals?.productTotals ?? [],
  );

  readonly exportFilename = computed(() => {
    const hosp = this.result()?.hospital?.shortName || this.result()?.hospital?.name;
    return hosp ? `hospital-sales-sheet-${hosp}` : 'hospital-sales-sheet';
  });

  readonly emptyMessage = computed(() =>
    this.selectedHospital()
      ? 'No posted cases found for this hospital in the selected date range.'
      : 'Select a hospital above to view its sales sheet.',
  );

  readonly totals = computed<ReportTotalItem[]>(() => {
    const ht = this.result()?.headerTotals;
    if (!ht) {
      return [];
    }
    const items: ReportTotalItem[] = [
      { label: 'Total stents', value: String(ht.totalStents) },
      { label: 'Total office amount', value: formatTaka(ht.totalOfficeAmount), tone: 'positive' },
      { label: 'Gross sales', value: formatTaka(ht.totalGross) },
      { label: 'Discounts', value: formatTaka(ht.totalDiscounts + ht.totalSpecialDiscount) },
      { label: 'Hospital charge', value: formatTaka(ht.totalHospitalCharge) },
      { label: 'Doctor pay', value: formatTaka(ht.totalDoctorPay) },
      { label: 'Technician pay', value: formatTaka(ht.totalTechnicianPay) },
    ];
    if (ht.totalProfit !== undefined) {
      items.push({
        label: 'Gross profit',
        value: formatTaka(ht.totalProfit),
        tone: ht.totalProfit < 0 ? 'danger' : 'positive',
      });
    }
    return items;
  });

  readonly columns = computed<DataTableColumn<SalesSheetRowItem>[]>(() => {
    const cols: DataTableColumn<SalesSheetRowItem>[] = [
      { key: 'date', label: 'Date', type: 'date', sortable: true },
      { key: 'patientName', label: 'Patient', sortable: true },
      { key: 'patientId', label: 'Patient ID', sortable: true, hideOnMobile: true },
      { key: 'doctorName', label: 'Doctor', sortable: true },
      { key: 'productSize', label: 'Product & Size', sortable: true },
      { key: 'lotNumber', label: 'Lot no.', sortable: true, hideOnMobile: true },
      { key: 'quantity', label: 'Qty', type: 'number', sortable: true },
      { key: 'price', label: 'Price', type: 'money', sortable: true },
      { key: 'discounts', label: 'Discount', type: 'money', sortable: true, hideOnMobile: true },
      { key: 'hospitalCharge', label: 'Hosp. charge', type: 'money', sortable: true, hideOnMobile: true },
      { key: 'specialDiscount', label: 'Special disc.', type: 'money', sortable: true, hideOnMobile: true },
      { key: 'doctorPay', label: 'Doctor pay', type: 'money', sortable: true, hideOnMobile: true },
      { key: 'technicianPay', label: 'Tech. pay', type: 'money', sortable: true, hideOnMobile: true },
      { key: 'officeAmount', label: 'Office amount', type: 'money', sortable: true },
    ];
    if (this.rows().some((r) => r.grossProfit !== undefined)) {
      cols.push({
        key: 'grossProfit',
        label: 'Gross profit',
        type: 'money',
        hideOnMobile: true,
      });
    }
    return cols;
  });

  ngOnInit(): void {
    this.hospitalService
      .getAllHospitals({ isActive: true, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          const list = res.data ?? [];
          this.hospitalOptions.set(
            list.map((h) => ({
              label: h.shortName ? `${h.name} (${h.shortName})` : h.name,
              value: h._id,
            })),
          );
          if (!this.selectedHospital() && list.length > 0) {
            this.selectedHospital.set(list[0]._id);
            this.loadReport();
          }
        },
        error: () => {
          this.uiService.error('Failed to load hospitals');
        },
      });
  }

  onQueryChange(query: ReportQueryState): void {
    this.latestQuery = query;
    this.sortBy.set(query.sortBy || 'date');
    this.sortOrder.set(query.sortOrder);
    if (this.selectedHospital()) {
      this.loadReport();
    }
  }

  onHospitalChange(hospitalId: string): void {
    this.selectedHospital.set(hospitalId);
    if (this.latestQuery) {
      this.latestQuery = { ...this.latestQuery, page: 1 };
    }
    this.loadReport();
  }

  private loadReport(): void {
    const hospital = this.selectedHospital();
    if (!hospital || !this.latestQuery) {
      this.result.set(null);
      return;
    }

    this.loading.set(true);
    this.reportService
      .getHospitalSalesSheet({
        hospital,
        from: this.latestQuery.from || undefined,
        to: this.latestQuery.to || undefined,
        search: this.latestQuery.search || undefined,
        sortBy: this.latestQuery.sortBy || undefined,
        sortOrder: this.latestQuery.sortOrder || undefined,
        page: this.latestQuery.page,
        pageSize: this.latestQuery.pageSize,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            this.result.set(res.data);
          }
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? 'Failed to load hospital sales sheet');
        },
      });
  }
}
