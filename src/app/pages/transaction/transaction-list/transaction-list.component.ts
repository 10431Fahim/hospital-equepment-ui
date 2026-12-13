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
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router } from '@angular/router';
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  BookOpen,
  FileSpreadsheet,
  LucideAngularModule,
  XCircle,
} from 'lucide-angular';
import { formatTaka } from '../../../core/utils/money.util';
import { AccountItem } from '../../../interfaces/common/account.interface';
import {
  FilterTransactionPayload,
  TRANSACTION_KINDS,
  TransactionDirection,
  TransactionItem,
  TransactionKind,
  TransactionStatus,
} from '../../../interfaces/common/transaction.interface';
import { AccountService } from '../../../services/common/account.service';
import { TransactionService } from '../../../services/common/transaction.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import {
  BadgeComponent,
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
import {
  TransactionCancelDialogComponent,
  TransactionCancelDialogResult,
} from '../transaction-cancel-dialog/transaction-cancel-dialog.component';
import {
  TransactionFormComponent,
  TransactionFormMode,
} from '../transaction-form/transaction-form.component';
import {
  getAccountNameFromRef,
  getTransactionKindLabel,
  getTransactionStatusLabel,
  getTransactionStatusTone,
  isTransferKind,
} from '../transaction.utils';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    LucideAngularModule,
    CanDirective,
    PageHeaderComponent,
    ButtonComponent,
    FilterRowComponent,
    DataTableComponent,
    PaginationComponent,
    BadgeComponent,
  ],
  templateUrl: './transaction-list.component.html',
  styleUrl: './transaction-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransactionListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly accountService = inject(AccountService);
  private readonly transactionService = inject(TransactionService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowDownLeftIcon = ArrowDownLeft;
  readonly ArrowUpRightIcon = ArrowUpRight;
  readonly ArrowLeftRightIcon = ArrowLeftRight;
  readonly BookOpenIcon = BookOpen;
  readonly FileSpreadsheetIcon = FileSpreadsheet;
  readonly XCircleIcon = XCircle;

  @ViewChild('kindTpl', { static: true })
  kindTpl!: NonNullable<DataTableColumn<TransactionItem>['cellTemplate']>;

  @ViewChild('amountTpl', { static: true })
  amountTpl!: NonNullable<DataTableColumn<TransactionItem>['cellTemplate']>;

  @ViewChild('reconciledTpl', { static: true })
  reconciledTpl!: NonNullable<DataTableColumn<TransactionItem>['cellTemplate']>;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<TransactionItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<TransactionItem>['cellTemplate']>;

  readonly rows = signal<TransactionItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);
  readonly filterSelects = signal<FilterSelectConfig[]>(
    this.buildFilterSelects([]),
  );

  readonly canSeeBank = computed(() => this.permissionService.canSeeBank());

  private search = '';
  private startDate = '';
  private endDate = '';
  private accountFilter = '';
  private kindFilter: TransactionKind | '' = '';
  private directionFilter: TransactionDirection | '' = '';
  private statusFilter: TransactionStatus | '' = '';
  private reconciledFilter = '';

  columns: DataTableColumn<TransactionItem>[] = [];

  ngOnInit(): void {
    this.buildColumns();
    this.loadAccountsForFilter();
    this.loadTransactions();
  }

  private buildColumns(): void {
    this.columns = [
      { key: 'voucherNo', label: 'Voucher' },
      { key: 'date', label: 'Date', type: 'date' },
      {
        key: 'account',
        label: 'Account',
        formatter: (row) => getAccountNameFromRef(row.account),
      },
      {
        key: 'kind',
        label: 'Kind',
        cellTemplate: this.kindTpl,
      },
      {
        key: 'reference',
        label: 'Ref / Note',
        hideOnMobile: true,
        formatter: (row) => {
          const parts = [row.method, row.reference, row.note].filter(Boolean);
          return parts.length ? parts.join(' · ') : '—';
        },
      },
      {
        key: 'amount',
        label: 'Amount',
        type: 'money',
        align: 'right',
        cellTemplate: this.amountTpl,
      },
      {
        key: 'reconciled',
        label: 'Reconciled',
        cellTemplate: this.reconciledTpl,
      },
      {
        key: 'status',
        label: 'Status',
        cellTemplate: this.statusTpl,
      },
      {
        key: 'actions',
        label: 'Actions',
        align: 'right',
        cellTemplate: this.actionsTpl,
      },
    ];
  }

  private buildFilterSelects(accounts: AccountItem[]): FilterSelectConfig[] {
    return [
      {
        key: 'account',
        label: 'Account',
        placeholder: 'All accounts',
        options: [
          { label: 'All accounts', value: '' },
          ...accounts.map((a) => ({ label: a.name, value: a._id })),
        ],
      },
      {
        key: 'direction',
        label: 'Direction',
        placeholder: 'All',
        options: [
          { label: 'All', value: '' },
          { label: 'Cash in', value: 'in' },
          { label: 'Cash out', value: 'out' },
        ],
      },
      {
        key: 'kind',
        label: 'Kind',
        placeholder: 'All kinds',
        options: [
          { label: 'All kinds', value: '' },
          ...TRANSACTION_KINDS.map((k) => ({
            label: getTransactionKindLabel(k),
            value: k,
          })),
        ],
      },
      {
        key: 'reconciled',
        label: 'Reconciled',
        placeholder: 'All',
        options: [
          { label: 'All', value: '' },
          { label: 'Reconciled', value: 'true' },
          { label: 'Unmatched', value: 'false' },
        ],
      },
      {
        key: 'status',
        label: 'Status',
        placeholder: 'All statuses',
        options: [
          { label: 'All statuses', value: '' },
          { label: 'Posted', value: 'posted' },
          { label: 'Cancelled', value: 'cancelled' },
        ],
      },
    ];
  }

  private loadAccountsForFilter(): void {
    this.accountService
      .getAllAccounts({ pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.filterSelects.set(this.buildFilterSelects(res.data ?? []));
        },
        error: () => {
          // Keep default filter selects if accounts list fails.
        },
      });
  }

  loadTransactions(): void {
    this.loading.set(true);
    const filter: FilterTransactionPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };
    if (this.search.trim()) {
      filter.search = this.search.trim();
    }
    if (this.startDate) {
      filter.from = this.startDate;
    }
    if (this.endDate) {
      filter.to = this.endDate;
    }
    if (this.accountFilter) {
      filter.account = this.accountFilter;
    }
    if (this.kindFilter) {
      filter.kind = this.kindFilter;
    }
    if (this.directionFilter) {
      filter.direction = this.directionFilter;
    }
    if (this.statusFilter) {
      filter.status = this.statusFilter;
    }
    if (this.reconciledFilter === 'true') {
      filter.reconciled = true;
    } else if (this.reconciledFilter === 'false') {
      filter.reconciled = false;
    }

    this.transactionService
      .getAllTransactions(filter)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? 0);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not load transactions.',
          );
        },
      });
  }

  onFilterChange(state: FilterRowState): void {
    this.search = state.search;
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.accountFilter = state.selectValues['account'] || '';
    this.directionFilter =
      (state.selectValues['direction'] as TransactionDirection) || '';
    this.kindFilter = (state.selectValues['kind'] as TransactionKind) || '';
    this.reconciledFilter = state.selectValues['reconciled'] || '';
    this.statusFilter = (state.selectValues['status'] as TransactionStatus) || '';
    this.currentPage.set(1);
    this.loadTransactions();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadTransactions();
  }

  openQuickForm(mode: TransactionFormMode): void {
    const ref = this.dialog.open(TransactionFormComponent, {
      data: { mode },
      maxWidth: '95vw',
    });
    ref
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((saved) => {
        if (saved) {
          this.loadTransactions();
        }
      });
  }

  cancelTransaction(row: TransactionItem, event: MouseEvent): void {
    event.stopPropagation();
    const ref = this.dialog.open<
      TransactionCancelDialogComponent,
      { voucherNo: string; isTransfer: boolean },
      TransactionCancelDialogResult | undefined
    >(TransactionCancelDialogComponent, {
      data: {
        voucherNo: row.voucherNo,
        isTransfer: isTransferKind(row.kind),
      },
      maxWidth: '95vw',
    });

    ref
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (!result?.reason) {
          return;
        }
        this.transactionService
          .cancelTransaction(row._id, { reason: result.reason })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (!res.success) {
                this.uiService.error(
                  res.message || 'Could not cancel transaction.',
                );
                return;
              }
              this.uiService.success('Transaction cancelled.');
              this.loadTransactions();
            },
            error: (err) => {
              this.uiService.error(
                err?.error?.message || 'Could not cancel transaction.',
              );
            },
          });
      });
  }

  openCashBook(): void {
    this.router.navigate(['/money/cash-book']);
  }

  openStatements(): void {
    this.router.navigate(['/money/statements']);
  }

  formatAmount(row: TransactionItem): string {
    const sign = row.direction === 'in' ? '+' : '-';
    return `${sign}${formatTaka(row.amount)}`;
  }

  isTransfer(kind: TransactionKind): boolean {
    return isTransferKind(kind);
  }

  getKindLabel(kind: TransactionKind): string {
    return getTransactionKindLabel(kind);
  }

  getStatusLabel(status: TransactionStatus): string {
    return getTransactionStatusLabel(status);
  }

  getStatusTone(status: TransactionStatus) {
    return getTransactionStatusTone(status);
  }
}
