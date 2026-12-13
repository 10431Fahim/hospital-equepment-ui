import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookOpen, LucideAngularModule } from 'lucide-angular';
import { formatTaka } from '../../../core/utils/money.util';
import {
  PartyAgingSummary,
  PayableGroupSummary,
  PayablePartyType,
  PayableSummaryResult,
  ReceivableAgingResult,
} from '../../../interfaces/common/ledger.interface';
import { LedgerService } from '../../../services/common/ledger.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  ButtonComponent,
  DataTableColumn,
  DataTableComponent,
  DateInputComponent,
  EmptyStateComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
  TabItem,
  TabsComponent,
} from '../../../shared/ui';

type AgingTab = 'receivable' | 'payable';

const PAYABLE_FILTER_OPTIONS: SelectOption<PayablePartyType | ''>[] = [
  { label: 'All payable parties', value: '' },
  { label: 'Suppliers', value: 'supplier' },
  { label: 'Doctors', value: 'doctor' },
  { label: 'Technicians', value: 'technician' },
];

@Component({
  selector: 'app-aging',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    DateInputComponent,
    SelectComponent,
    TabsComponent,
    DataTableComponent,
    EmptyStateComponent,
    BadgeComponent,
    TakaPipe,
  ],
  templateUrl: './aging.component.html',
  styleUrl: './aging.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgingComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly ledgerService = inject(LedgerService);
  private readonly uiService = inject(UiService);

  readonly BookOpenIcon = BookOpen;

  @ViewChild('partyTpl', { static: true })
  partyTpl!: NonNullable<DataTableColumn<PartyAgingSummary>['cellTemplate']>;

  @ViewChild('bucket60Tpl', { static: true })
  bucket60Tpl!: NonNullable<
    DataTableColumn<PartyAgingSummary>['cellTemplate']
  >;

  @ViewChild('totalDueTpl', { static: true })
  totalDueTpl!: NonNullable<
    DataTableColumn<PartyAgingSummary>['cellTemplate']
  >;

  readonly payableFilterOptions = PAYABLE_FILTER_OPTIONS;
  readonly tabs: TabItem[] = [
    { id: 'receivable', label: 'Receivable aging (Hospitals)' },
    { id: 'payable', label: 'Payable summary' },
  ];

  activeTab: AgingTab = 'receivable';
  asOfDate = this.todayIso();
  includeZero = false;
  payablePartyType: PayablePartyType | '' = '';

  readonly loading = signal(false);
  readonly receivable = signal<ReceivableAgingResult | null>(null);
  readonly payable = signal<PayableSummaryResult | null>(null);

  columns: DataTableColumn<PartyAgingSummary>[] = [];

  ngOnInit(): void {
    this.buildColumns();
    const qpTab = this.route.snapshot.queryParamMap.get('tab');
    if (qpTab === 'payable' || qpTab === 'receivable') {
      this.activeTab = qpTab;
    }
    this.loadData();
  }

  private buildColumns(): void {
    this.columns = [
      {
        key: 'partyName',
        label: 'Party',
        cellTemplate: this.partyTpl,
      },
      {
        key: 'days0To30',
        label: '0–30 days',
        type: 'money',
        align: 'right',
        formatter: (row) => formatTaka(row.days0To30),
      },
      {
        key: 'days31To60',
        label: '31–60 days',
        type: 'money',
        align: 'right',
        formatter: (row) => formatTaka(row.days31To60),
      },
      {
        key: 'days60Plus',
        label: '60+ days',
        type: 'money',
        align: 'right',
        cellTemplate: this.bucket60Tpl,
      },
      {
        key: 'totalDue',
        label: 'Total due',
        type: 'money',
        align: 'right',
        cellTemplate: this.totalDueTpl,
      },
      {
        key: 'advanceAmount',
        label: 'Advance',
        type: 'money',
        align: 'right',
        hideOnMobile: true,
        formatter: (row) =>
          row.advanceAmount > 0 ? formatTaka(row.advanceAmount) : '—',
      },
      {
        key: 'openDocumentsCount',
        label: 'Open docs',
        type: 'number',
        align: 'right',
        hideOnMobile: true,
      },
    ];
  }

  onTabChange(tabId: string): void {
    if (tabId === 'receivable' || tabId === 'payable') {
      this.activeTab = tabId;
      this.loadData();
    }
  }

  loadData(): void {
    if (this.activeTab === 'receivable') {
      this.loadReceivableAging();
    } else {
      this.loadPayableSummary();
    }
  }

  openPartyLedger(row: PartyAgingSummary): void {
    this.router.navigate(['/money/ledgers'], {
      queryParams: {
        partyType: row.partyType,
        partyId: row.partyId,
      },
    });
  }

  goToLedgers(): void {
    this.router.navigate(['/money/ledgers']);
  }

  formatTakaValue(value: number): string {
    return formatTaka(value);
  }

  getPayableGroups(result: PayableSummaryResult): Array<{
    key: string;
    label: string;
    group: PayableGroupSummary;
  }> {
    const groups: Array<{
      key: string;
      label: string;
      group: PayableGroupSummary;
    }> = [];
    if (result.suppliers) {
      groups.push({ key: 'suppliers', label: 'Suppliers', group: result.suppliers });
    }
    if (result.doctors) {
      groups.push({ key: 'doctors', label: 'Doctors', group: result.doctors });
    }
    if (result.technicians) {
      groups.push({
        key: 'technicians',
        label: 'Technicians',
        group: result.technicians,
      });
    }
    return groups;
  }

  private loadReceivableAging(): void {
    this.loading.set(true);
    this.ledgerService
      .getReceivableAging({
        asOfDate: this.asOfDate || undefined,
        includeZero: this.includeZero,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            this.receivable.set(res.data);
          } else {
            this.uiService.error(
              res.message || 'Failed to load receivable aging',
            );
          }
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to load receivable aging',
          );
        },
      });
  }

  private loadPayableSummary(): void {
    this.loading.set(true);
    this.ledgerService
      .getPayableSummary({
        asOfDate: this.asOfDate || undefined,
        partyType: this.payablePartyType || undefined,
        includeZero: this.includeZero,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            this.payable.set(res.data);
          } else {
            this.uiService.error(
              res.message || 'Failed to load payable summary',
            );
          }
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to load payable summary',
          );
        },
      });
  }

  private todayIso(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
