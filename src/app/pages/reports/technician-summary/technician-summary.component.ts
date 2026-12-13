import { CommonModule } from '@angular/common';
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
  TechnicianSummaryItem,
  TechnicianSummaryResult,
} from '../../../interfaces/common/report.interface';
import { ReportService } from '../../../services/common/report.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  DataTableColumn,
  ReportPageComponent,
  ReportQueryState,
  ReportTotalItem,
} from '../../../shared/ui';

@Component({
  selector: 'app-technician-summary',
  standalone: true,
  imports: [CommonModule, ReportPageComponent, TakaPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Technician summary"
      subtitle="Cases attended, pay earned, paid, and due per technician"
      searchPlaceholder="Search technician name or phone..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="result()?.pagination ?? null"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="technician-pay-summary"
      trackByKey="technicianId"
      (queryChange)="onQueryChange($event)"
    />

    <ng-template #rankTpl let-row>
      <span class="rank-badge">#{{ row.rank }}</span>
    </ng-template>

    <ng-template #dueTpl let-row>
      <span [class.text-danger]="row.due > 0">{{ row.due | taka }}</span>
    </ng-template>
  `,
  styles: [`
    .rank-badge {
      font-weight: 600;
      color: var(--color-accent);
      font-variant-numeric: tabular-nums;
    }

    .text-danger {
      color: var(--color-danger);
      font-weight: 500;
    }
  `],
})
export class TechnicianSummaryComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly uiService = inject(UiService);

  @ViewChild('rankTpl', { static: true })
  rankTpl!: NonNullable<DataTableColumn<TechnicianSummaryItem>['cellTemplate']>;

  @ViewChild('dueTpl', { static: true })
  dueTpl!: NonNullable<DataTableColumn<TechnicianSummaryItem>['cellTemplate']>;

  readonly loading = signal(false);
  readonly result = signal<TechnicianSummaryResult | null>(null);
  readonly sortBy = signal('rank');
  readonly sortOrder = signal<'asc' | 'desc' | ''>('asc');

  readonly totals = computed<ReportTotalItem[]>(() => {
    const t = this.result()?.totals;
    if (!t) {
      return [];
    }
    return [
      { label: 'Technicians', value: String(t.totalTechnicians) },
      { label: 'Cases', value: String(t.totalCases) },
      { label: 'Earned', value: formatTaka(t.totalEarned) },
      { label: 'Paid', value: formatTaka(t.totalPaid), tone: 'positive' },
      { label: 'Due', value: formatTaka(t.totalDue), tone: t.totalDue > 0 ? 'danger' : 'default' },
    ];
  });

  readonly columns = computed<DataTableColumn<TechnicianSummaryItem>[]>(() => [
    { key: 'rank', label: 'Rank', sortable: true, cellTemplate: this.rankTpl, width: '70px' },
    { key: 'technicianName', label: 'Technician', sortable: true },
    { key: 'phone', label: 'Phone', hideOnMobile: true },
    { key: 'caseCount', label: 'Cases', type: 'number', sortable: true },
    { key: 'earned', label: 'Earned', type: 'money', sortable: true },
    { key: 'paid', label: 'Paid', type: 'money', sortable: true },
    { key: 'due', label: 'Due', type: 'money', sortable: true, cellTemplate: this.dueTpl },
  ]);

  onQueryChange(query: ReportQueryState): void {
    this.sortBy.set(query.sortBy || 'rank');
    this.sortOrder.set(query.sortOrder);
    this.loadReport(query);
  }

  private loadReport(query: ReportQueryState): void {
    this.loading.set(true);
    this.reportService
      .getTechnicianSummary({
        from: query.from || undefined,
        to: query.to || undefined,
        search: query.search || undefined,
        sortBy: query.sortBy || undefined,
        sortOrder: query.sortOrder || undefined,
        page: query.page,
        pageSize: query.pageSize,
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
          this.uiService.error(err?.error?.message ?? 'Failed to load technician summary');
        },
      });
  }
}
