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
import { MatDialog } from '@angular/material/dialog';
import {
  ArrowLeft,
  CheckCircle2,
  LucideAngularModule,
  Plus,
} from 'lucide-angular';
import { formatTaka } from '../../../core/utils/money.util';
import { AccountItem } from '../../../interfaces/common/account.interface';
import {
  ReconciliationAccountRef,
  ReconciliationItem,
  ReconciliationSummary,
} from '../../../interfaces/common/reconciliation.interface';
import { TransactionItem } from '../../../interfaces/common/transaction.interface';
import { AccountService } from '../../../services/common/account.service';
import { ReconciliationService } from '../../../services/common/reconciliation.service';
import { UiService } from '../../../services/core/ui.service';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  ButtonComponent,
  ConfirmDialogComponent,
  ConfirmDialogData,
  DataTableColumn,
  DataTableComponent,
  DateInputComponent,
  EmptyStateComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
  TabItem,
  TabsComponent,
} from '../../../shared/ui';

type ReconciliationTab = 'unmatched' | 'ticked';

@Component({
  selector: 'app-reconciliation',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    DateInputComponent,
    InputComponent,
    SelectComponent,
    TabsComponent,
    DataTableComponent,
    EmptyStateComponent,
    BadgeComponent,
    TakaPipe,
    DateDmyPipe,
  ],
  templateUrl: './reconciliation.component.html',
  styleUrl: './reconciliation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReconciliationComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);
  private readonly accountService = inject(AccountService);
  private readonly reconciliationService = inject(ReconciliationService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly CheckCircle2Icon = CheckCircle2;
  readonly ArrowLeftIcon = ArrowLeft;

  @ViewChild('kindTpl', { static: true })
  kindTpl!: NonNullable<DataTableColumn<TransactionItem>['cellTemplate']>;

  @ViewChild('amountTpl', { static: true })
  amountTpl!: NonNullable<DataTableColumn<TransactionItem>['cellTemplate']>;

  @ViewChild('actionTpl', { static: true })
  actionTpl!: NonNullable<DataTableColumn<TransactionItem>['cellTemplate']>;

  @ViewChild('recAccountTpl', { static: true })
  recAccountTpl!: NonNullable<
    DataTableColumn<ReconciliationItem>['cellTemplate']
  >;

  @ViewChild('recStatusTpl', { static: true })
  recStatusTpl!: NonNullable<
    DataTableColumn<ReconciliationItem>['cellTemplate']
  >;

  // Start form state
  startAccountId = '';
  startStatementDate = this.todayIso();
  startClosingBalance = '';

  // List & active reconciliation state
  readonly accountOptions = signal<SelectOption<string>[]>([]);
  readonly reconciliations = signal<ReconciliationItem[]>([]);
  readonly listLoading = signal(false);
  readonly starting = signal(false);

  readonly activeSummary = signal<ReconciliationSummary | null>(null);
  readonly detailLoading = signal(false);
  readonly togglingId = signal<string | null>(null);
  readonly completing = signal(false);

  activeTab: ReconciliationTab = 'unmatched';
  txColumns: DataTableColumn<TransactionItem>[] = [];
  listColumns: DataTableColumn<ReconciliationItem>[] = [];

  ngOnInit(): void {
    this.buildColumns();
    this.loadAccounts();
    this.loadReconciliations();
  }

  private buildColumns(): void {
    this.listColumns = [
      {
        key: 'account',
        label: 'Account',
        cellTemplate: this.recAccountTpl,
      },
      { key: 'statementDate', label: 'Statement date', type: 'date' },
      {
        key: 'statementClosingBalance',
        label: 'Statement closing',
        type: 'money',
        align: 'right',
        formatter: (row) => formatTaka(row.statementClosingBalance),
      },
      {
        key: 'matchedTotal',
        label: 'Matched net',
        type: 'money',
        align: 'right',
        hideOnMobile: true,
        formatter: (row) => formatTaka(row.matchedTotal),
      },
      {
        key: 'status',
        label: 'Status',
        cellTemplate: this.recStatusTpl,
      },
    ];

    this.txColumns = [
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'voucherNo', label: 'Voucher' },
      {
        key: 'kind',
        label: 'Kind',
        cellTemplate: this.kindTpl,
      },
      {
        key: 'note',
        label: 'Ref / Note',
        hideOnMobile: true,
        formatter: (row) =>
          [row.reference, row.note].filter(Boolean).join(' — ') || '—',
      },
      {
        key: 'amount',
        label: 'Amount',
        type: 'money',
        align: 'right',
        cellTemplate: this.amountTpl,
      },
      {
        key: 'actions',
        label: '',
        align: 'right',
        cellTemplate: this.actionTpl,
      },
    ];
  }

  get detailTabs(): TabItem[] {
    const summary = this.activeSummary();
    return [
      {
        id: 'unmatched',
        label: 'Unmatched',
        count: summary?.unmatchedCount ?? 0,
      },
      {
        id: 'ticked',
        label: 'Matched (ticked)',
        count: summary?.tickedCount ?? 0,
      },
    ];
  }

  get visibleTransactions(): TransactionItem[] {
    const summary = this.activeSummary();
    if (!summary) {
      return [];
    }
    return this.activeTab === 'unmatched' ? summary.unmatched : summary.ticked;
  }

  onTabChange(tabId: string): void {
    if (tabId === 'unmatched' || tabId === 'ticked') {
      this.activeTab = tabId;
    }
  }

  startReconciliation(): void {
    if (!this.startAccountId || !this.startStatementDate) {
      this.uiService.error('Select an account and statement date');
      return;
    }
    const parsedBalance = Math.round(Number(this.startClosingBalance));
    if (!Number.isFinite(parsedBalance)) {
      this.uiService.error('Enter a valid statement closing balance');
      return;
    }

    this.starting.set(true);
    this.reconciliationService
      .start({
        account: this.startAccountId,
        statementDate: this.startStatementDate,
        statementClosingBalance: parsedBalance,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.starting.set(false);
          if (res.success && res.data?._id) {
            this.uiService.success('Reconciliation started');
            this.startClosingBalance = '';
            this.loadReconciliations();
            this.openReconciliation(res.data._id);
          } else {
            this.uiService.error(
              res.message || 'Failed to start reconciliation',
            );
          }
        },
        error: (err) => {
          this.starting.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to start reconciliation',
          );
        },
      });
  }

  openReconciliation(id: string): void {
    this.detailLoading.set(true);
    this.reconciliationService
      .getById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.detailLoading.set(false);
          if (res.success && res.data) {
            this.activeSummary.set(res.data);
          } else {
            this.uiService.error(
              res.message || 'Failed to load reconciliation',
            );
          }
        },
        error: (err) => {
          this.detailLoading.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to load reconciliation',
          );
        },
      });
  }

  closeDetail(): void {
    this.activeSummary.set(null);
    this.loadReconciliations();
  }

  toggleTransaction(tx: TransactionItem): void {
    const summary = this.activeSummary();
    if (!summary || summary.reconciliation.status === 'completed') {
      return;
    }

    const recId = summary.reconciliation._id;
    this.togglingId.set(tx._id);
    this.reconciliationService
      .toggle(recId, tx._id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.togglingId.set(null);
          if (res.success) {
            this.openReconciliation(recId);
          } else {
            this.uiService.error(
              res.message || 'Failed to update transaction',
            );
          }
        },
        error: (err) => {
          this.togglingId.set(null);
          this.uiService.error(
            err?.error?.message || 'Failed to update transaction',
          );
        },
      });
  }

  confirmComplete(): void {
    const summary = this.activeSummary();
    if (!summary || summary.reconciliation.status === 'completed') {
      return;
    }

    const diff = summary.difference;
    const message =
      diff === 0
        ? 'Difference is ৳0. Complete this reconciliation? Completed reconciliations cannot be edited.'
        : `There is still a difference of ${formatTaka(diff)} between the statement closing balance and the book balance of ticked items. Complete anyway?`;

    const ref = this.dialog.open<
      ConfirmDialogComponent,
      ConfirmDialogData,
      boolean
    >(ConfirmDialogComponent, {
      data: {
        title: 'Complete reconciliation',
        message,
        confirmLabel: 'Complete',
        tone: diff === 0 ? 'primary' : 'danger',
      },
    });

    ref
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((confirmed) => {
        if (confirmed) {
          this.completeReconciliation(summary.reconciliation._id);
        }
      });
  }

  private completeReconciliation(id: string): void {
    this.completing.set(true);
    this.reconciliationService
      .complete(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.completing.set(false);
          if (res.success) {
            this.uiService.success('Reconciliation completed');
            this.openReconciliation(id);
            this.loadReconciliations();
          } else {
            this.uiService.error(
              res.message || 'Failed to complete reconciliation',
            );
          }
        },
        error: (err) => {
          this.completing.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to complete reconciliation',
          );
        },
      });
  }

  getAccountLabel(account: string | ReconciliationAccountRef): string {
    if (!account) {
      return '—';
    }
    if (typeof account === 'string') {
      return account;
    }
    return account.lastDigits
      ? `${account.name} (••${account.lastDigits})`
      : account.name;
  }

  formatTakaValue(value: number): string {
    return formatTaka(value);
  }

  formatTxNote(tx: TransactionItem): string {
    return [tx.reference, tx.note].filter(Boolean).join(' — ');
  }

  private loadAccounts(): void {
    this.accountService
      .getAllAccounts({ page: 1, pageSize: 200, isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          const items: AccountItem[] = res.data || [];
          const opts = items.map((acc) => ({
            value: acc._id,
            label: acc.lastDigits
              ? `${acc.name} (••${acc.lastDigits})`
              : acc.name,
          }));
          this.accountOptions.set(opts);
          if (opts.length > 0 && !this.startAccountId) {
            this.startAccountId = opts[0].value;
          }
        },
      });
  }

  private loadReconciliations(): void {
    this.listLoading.set(true);
    this.reconciliationService
      .getAll({ page: 1, pageSize: 50 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.listLoading.set(false);
          this.reconciliations.set(res.data || []);
        },
        error: () => {
          this.listLoading.set(false);
          this.uiService.error('Failed to load reconciliations');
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
