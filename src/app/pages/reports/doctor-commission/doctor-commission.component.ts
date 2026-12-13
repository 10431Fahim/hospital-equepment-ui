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
  DoctorCommissionItem,
  DoctorCommissionResult,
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
  selector: 'app-doctor-commission',
  standalone: true,
  imports: [CommonModule, ReportPageComponent, TakaPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Doctor commission"
      subtitle="Commission earned, paid, and due per doctor"
      searchPlaceholder="Search doctor name or speciality..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="result()?.pagination ?? null"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="doctor-commission-report"
      trackByKey="doctorId"
      (queryChange)="onQueryChange($event)"
    />

    <ng-template #rankTpl let-row>
      <span class="rank-badge">#{{ row.rank }}</span>
    </ng-template>

    <ng-template #doctorTpl let-row>
      <div class="doctor-cell">
        <span class="doctor-cell__name">{{ row.title ? row.title + ' ' : '' }}{{ row.doctorName }}</span>
        @if (row.speciality) {
          <span class="doctor-cell__sub">{{ row.speciality }}</span>
        }
      </div>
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

    .doctor-cell {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .doctor-cell__name {
      font-weight: 500;
      color: var(--color-ink);
    }

    .doctor-cell__sub {
      font-size: 12px;
      color: var(--color-muted);
    }

    .text-danger {
      color: var(--color-danger);
      font-weight: 500;
    }
  `],
})
export class DoctorCommissionComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly uiService = inject(UiService);

  @ViewChild('rankTpl', { static: true })
  rankTpl!: NonNullable<DataTableColumn<DoctorCommissionItem>['cellTemplate']>;

  @ViewChild('doctorTpl', { static: true })
  doctorTpl!: NonNullable<DataTableColumn<DoctorCommissionItem>['cellTemplate']>;

  @ViewChild('dueTpl', { static: true })
  dueTpl!: NonNullable<DataTableColumn<DoctorCommissionItem>['cellTemplate']>;

  readonly loading = signal(false);
  readonly result = signal<DoctorCommissionResult | null>(null);
  readonly sortBy = signal('rank');
  readonly sortOrder = signal<'asc' | 'desc' | ''>('asc');

  readonly totals = computed<ReportTotalItem[]>(() => {
    const t = this.result()?.totals;
    if (!t) {
      return [];
    }
    return [
      { label: 'Doctors', value: String(t.totalDoctors) },
      { label: 'Cases', value: String(t.totalCases) },
      { label: 'Earned', value: formatTaka(t.totalEarned) },
      { label: 'Paid', value: formatTaka(t.totalPaid), tone: 'positive' },
      { label: 'Due', value: formatTaka(t.totalDue), tone: t.totalDue > 0 ? 'danger' : 'default' },
    ];
  });

  readonly columns = computed<DataTableColumn<DoctorCommissionItem>[]>(() => [
    { key: 'rank', label: 'Rank', sortable: true, cellTemplate: this.rankTpl, width: '70px' },
    { key: 'doctorName', label: 'Doctor', sortable: true, cellTemplate: this.doctorTpl },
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
      .getDoctorCommission({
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
          this.uiService.error(err?.error?.message ?? 'Failed to load doctor commission report');
        },
      });
  }
}
