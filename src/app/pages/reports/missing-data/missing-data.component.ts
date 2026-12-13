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
import { RouterLink } from '@angular/router';
import {
  AuditReportResult,
  MissingDataIssueType,
  MissingDataReportResult,
  ReportPagination,
} from '../../../interfaces/common/report.interface';
import { ReportService } from '../../../services/common/report.service';
import { UiService } from '../../../services/core/ui.service';
import {
  BadgeComponent,
  DataTableColumn,
  ReportPageComponent,
  ReportQueryState,
  ReportTotalItem,
  SelectComponent,
  SelectOption,
  TabItem,
  TabsComponent,
} from '../../../shared/ui';

type MissingDataTab = 'missing-data' | 'audit-log';

const TABS: TabItem[] = [
  { id: 'missing-data', label: 'Missing data' },
  { id: 'audit-log', label: 'Audit log report' },
];

const ISSUE_TYPE_OPTIONS: SelectOption<MissingDataIssueType>[] = [
  { label: 'All issues', value: 'all' },
  { label: 'Missing patient info', value: 'missing-patient-info' },
  { label: 'Missing lot', value: 'missing-lot' },
  { label: 'Missing expiry', value: 'missing-expiry' },
  { label: 'Unknown lot cost', value: 'unknown-lot-cost' },
];

const IN_STOCK_LOTS_OPTIONS: SelectOption<string>[] = [
  { label: 'In-stock lots only', value: 'true' },
  { label: 'All lots', value: 'false' },
];

const AUDIT_ACTION_OPTIONS: SelectOption<string>[] = [
  { label: 'Create', value: 'CREATE' },
  { label: 'Update', value: 'UPDATE' },
  { label: 'Delete', value: 'DELETE' },
  { label: 'Cancel', value: 'CANCEL' },
  { label: 'Approve', value: 'APPROVE' },
];

@Component({
  selector: 'app-missing-data',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    RouterLink,
    ReportPageComponent,
    SelectComponent,
    TabsComponent,
    BadgeComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Data quality & audit report"
      subtitle="Cases or lots with missing patient info, lot numbers, expiry dates, or cost, plus audit log"
      searchPlaceholder="Search document, product, lot, or detail..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="exportDescriptor()"
      [exportFilename]="activeTab() === 'missing-data' ? 'missing-data-report' : 'audit-log-report'"
      [trackByKey]="activeTab() === 'missing-data' ? 'key' : '_id'"
      emptyTitle="No issues found"
      emptyMessage="No records match the selected filters."
      (queryChange)="onQueryChange($event)"
    >
      @if (activeTab() === 'missing-data') {
        <div reportFilters class="report-filter-slot">
          <app-select
            label="Issue type"
            [options]="issueTypeOptions"
            [value]="selectedIssueType()"
            (valueChange)="onIssueTypeChange($event)"
          />
        </div>

        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Lot scope"
            [options]="inStockLotsOptions"
            [value]="onlyInStockLots() ? 'true' : 'false'"
            (valueChange)="onInStockLotsChange($event)"
          />
        </div>
      } @else {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Action"
            placeholder="All actions"
            [allowEmpty]="true"
            [options]="auditActionOptions"
            [value]="selectedAction()"
            (valueChange)="onActionChange($event)"
          />
        </div>
      }

      <div reportExtra class="md-extra">
        <div class="md-top-row">
          <app-tabs
            [tabs]="tabs"
            [activeTab]="activeTab()"
            (tabChange)="onTabChange($event)"
          />
          <a routerLink="/setup/audit-log" class="md-audit-link">
            Open full Audit Log page →
          </a>
        </div>
      </div>
    </app-report-page>

    <ng-template #dateTpl let-row let-col="column">
      {{ row[col.key] ? (row[col.key] | date: 'dd MMM yyyy') : '—' }}
    </ng-template>

    <ng-template #issueTpl let-row>
      <app-badge [tone]="issueTone(row.issueType)">{{ issueLabel(row.issueType) }}</app-badge>
    </ng-template>

    <ng-template #actionTpl let-row>
      <app-badge tone="neutral">{{ row.action }}</app-badge>
    </ng-template>
  `,
  styles: [`
    .report-filter-slot {
      width: 200px;
      flex: 0 0 auto;
    }

    .report-filter-slot--sm {
      width: 170px;
    }

    .md-extra {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .md-top-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .md-audit-link {
      font-size: 13px;
      font-weight: 500;
      color: var(--color-accent);
      text-decoration: none;
    }

    .md-audit-link:hover {
      text-decoration: underline;
    }

    @media (max-width: 767px) {
      .report-filter-slot,
      .report-filter-slot--sm {
        width: 100%;
      }
    }
  `],
})
export class MissingDataComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly uiService = inject(UiService);

  @ViewChild('dateTpl', { static: true })
  dateTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  @ViewChild('issueTpl', { static: true })
  issueTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  @ViewChild('actionTpl', { static: true })
  actionTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  readonly tabs = TABS;
  readonly issueTypeOptions = ISSUE_TYPE_OPTIONS;
  readonly inStockLotsOptions = IN_STOCK_LOTS_OPTIONS;
  readonly auditActionOptions = AUDIT_ACTION_OPTIONS;

  readonly activeTab = signal<MissingDataTab>('missing-data');
  readonly selectedIssueType = signal<MissingDataIssueType>('all');
  readonly onlyInStockLots = signal(true);
  readonly selectedAction = signal('');

  readonly loading = signal(false);
  readonly missingResult = signal<MissingDataReportResult | null>(null);
  readonly auditResult = signal<AuditReportResult | null>(null);

  readonly sortBy = signal('');
  readonly sortOrder = signal<'asc' | 'desc' | ''>('');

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

  readonly rows = computed<Record<string, unknown>[]>(() => {
    if (this.activeTab() === 'audit-log') {
      return (this.auditResult()?.items ?? []) as unknown as Record<string, unknown>[];
    }
    return (this.missingResult()?.items ?? []) as unknown as Record<string, unknown>[];
  });

  readonly pagination = computed<ReportPagination | null>(() => {
    const res = this.activeTab() === 'audit-log' ? this.auditResult() : this.missingResult();
    if (!res) return null;
    return {
      page: res.page,
      pageSize: res.pageSize,
      totalCount: res.total,
      totalPages: res.totalPages,
    };
  });

  readonly exportDescriptor = computed(() =>
    this.activeTab() === 'audit-log'
      ? this.auditResult()?.export ?? null
      : this.missingResult()?.export ?? null,
  );

  readonly totals = computed<ReportTotalItem[]>(() => {
    if (this.activeTab() === 'audit-log') {
      const res = this.auditResult();
      if (!res) return [];
      return [{ label: 'Audit entries', value: String(res.total) }];
    }
    const res = this.missingResult();
    if (!res) return [];
    const s = res.summary;
    return [
      {
        label: 'Total issues',
        value: String(s.totalIssues),
        tone: s.totalIssues > 0 ? 'warning' : 'positive',
      },
      { label: 'Missing patient', value: String(s['missing-patient-info'] ?? 0) },
      { label: 'Missing lot', value: String(s['missing-lot'] ?? 0) },
      { label: 'Missing expiry', value: String(s['missing-expiry'] ?? 0) },
      { label: 'Unknown cost', value: String(s['unknown-lot-cost'] ?? 0) },
    ];
  });

  readonly columns = computed<DataTableColumn<Record<string, unknown>>[]>(() => {
    if (this.activeTab() === 'audit-log') {
      return [
        { key: 'createdAt', label: 'Date', sortable: true, cellTemplate: this.dateTpl },
        { key: 'userName', label: 'User' },
        { key: 'module', label: 'Module', sortable: true },
        { key: 'action', label: 'Action', sortable: true, cellTemplate: this.actionTpl },
        { key: 'documentNo', label: 'Document No', sortable: true },
        { key: 'summary', label: 'Summary' },
      ];
    }

    return [
      { key: 'issueType', label: 'Issue', sortable: true, cellTemplate: this.issueTpl },
      { key: 'documentNo', label: 'Document / Lot', sortable: true },
      { key: 'date', label: 'Date', sortable: true, cellTemplate: this.dateTpl },
      { key: 'productName', label: 'Product', sortable: true },
      { key: 'lotNumber', label: 'Lot No', sortable: true },
      { key: 'detail', label: 'Detail' },
    ];
  });

  issueTone(t: unknown): 'danger' | 'warning' | 'neutral' {
    if (t === 'missing-lot' || t === 'missing-patient-info') return 'danger';
    if (t === 'missing-expiry' || t === 'unknown-lot-cost') return 'warning';
    return 'neutral';
  }

  issueLabel(t: unknown): string {
    switch (t) {
      case 'missing-patient-info':
        return 'Missing patient';
      case 'missing-lot':
        return 'Missing lot';
      case 'missing-expiry':
        return 'Missing expiry';
      case 'unknown-lot-cost':
        return 'Unknown cost';
      default:
        return String(t ?? '');
    }
  }

  onTabChange(tabId: string): void {
    this.activeTab.set(tabId as MissingDataTab);
    this.sortBy.set('');
    this.sortOrder.set('');
    this.lastQuery = { ...this.lastQuery, page: 1, sortBy: '', sortOrder: '' };
    this.fetchReport();
  }

  onIssueTypeChange(value: string): void {
    this.selectedIssueType.set((value as MissingDataIssueType) || 'all');
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onInStockLotsChange(value: string): void {
    this.onlyInStockLots.set(value !== 'false');
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onActionChange(value: string): void {
    this.selectedAction.set(value);
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onQueryChange(query: ReportQueryState): void {
    this.lastQuery = query;
    this.sortBy.set(query.sortBy);
    this.sortOrder.set(query.sortOrder);
    this.fetchReport();
  }

  private fetchReport(): void {
    this.loading.set(true);

    if (this.activeTab() === 'audit-log') {
      const sortBy = (
        ['createdAt', 'module', 'action', 'documentNo'].includes(this.lastQuery.sortBy)
          ? this.lastQuery.sortBy
          : undefined
      ) as 'createdAt' | 'module' | 'action' | 'documentNo' | undefined;

      this.reportService
        .getAuditReport({
          from: this.lastQuery.from || undefined,
          to: this.lastQuery.to || undefined,
          search: this.lastQuery.search || undefined,
          action: this.selectedAction() || undefined,
          sortBy,
          sortOrder: (this.lastQuery.sortOrder || undefined) as 'asc' | 'desc' | undefined,
          page: this.lastQuery.page,
          pageSize: this.lastQuery.pageSize,
        })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res) => {
            this.auditResult.set(res.data ?? null);
            this.loading.set(false);
          },
          error: (err) => {
            this.loading.set(false);
            this.uiService.error(err?.error?.message ?? 'Failed to load audit log report');
          },
        });
      return;
    }

    this.reportService
      .getMissingDataReport({
        type: this.selectedIssueType(),
        onlyInStockLots: this.onlyInStockLots(),
        from: this.lastQuery.from || undefined,
        to: this.lastQuery.to || undefined,
        search: this.lastQuery.search || undefined,
        sortBy: this.lastQuery.sortBy || undefined,
        sortOrder: (this.lastQuery.sortOrder || undefined) as 'asc' | 'desc' | undefined,
        page: this.lastQuery.page,
        pageSize: this.lastQuery.pageSize,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.missingResult.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? 'Failed to load missing data report');
        },
      });
  }
}
