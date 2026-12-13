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
  BellRing,
  LucideAngularModule,
  Paperclip,
  Plus,
  XCircle,
} from 'lucide-angular';
import { AccountItem } from '../../../interfaces/common/account.interface';
import {
  ExpenseCategoryItem,
  ExpenseItem,
  ExpenseStatus,
  FilterExpensePayload,
} from '../../../interfaces/common/expense.interface';
import { AccountService } from '../../../services/common/account.service';
import { ExpenseService } from '../../../services/common/expense.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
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
  SelectOption,
} from '../../../shared/ui';
import {
  ExpenseCancelDialogComponent,
  ExpenseCancelDialogResult,
} from '../expense-cancel-dialog/expense-cancel-dialog.component';
import { ExpenseNavComponent } from '../expense-nav/expense-nav.component';
import {
  EXPENSE_STATUS_OPTIONS,
  currentMonthKey,
  getAccountName,
  getCategoryName,
  getExpenseStatusLabel,
  getExpenseStatusTone,
} from '../expense.utils';

@Component({
  selector: 'app-expense-list',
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
    ExpenseNavComponent,
    TakaPipe,
  ],
  templateUrl: './expense-list.component.html',
  styleUrl: './expense-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpenseListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly expenseService = inject(ExpenseService);
  private readonly accountService = inject(AccountService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly XCircleIcon = XCircle;
  readonly BellRingIcon = BellRing;
  readonly PaperclipIcon = Paperclip;

  @ViewChild('categoryTpl', { static: true })
  categoryTpl!: NonNullable<DataTableColumn<ExpenseItem>['cellTemplate']>;

  @ViewChild('detailTpl', { static: true })
  detailTpl!: NonNullable<DataTableColumn<ExpenseItem>['cellTemplate']>;

  @ViewChild('amountTpl', { static: true })
  amountTpl!: NonNullable<DataTableColumn<ExpenseItem>['cellTemplate']>;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<ExpenseItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<ExpenseItem>['cellTemplate']>;

  readonly rows = signal<ExpenseItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalItems = signal(0);

  readonly search = signal('');
  readonly fromDate = signal('');
  readonly toDate = signal('');
  readonly categoryFilter = signal('');
  readonly accountFilter = signal('');
  readonly statusFilter = signal<ExpenseStatus | ''>('');

  readonly categoryOptions = signal<SelectOption<string>[]>([]);
  readonly accountOptions = signal<SelectOption<string>[]>([]);
  readonly dueReminderCount = signal(0);

  readonly canCancel = computed(() =>
    this.permissionService.can('expenses', 'cancel'),
  );

  readonly postedPageTotal = computed(() =>
    this.rows()
      .filter((row) => row.status === 'posted')
      .reduce((sum, row) => sum + Number(row.amount || 0), 0),
  );

  readonly filterSelects = computed<FilterSelectConfig[]>(() => [
    {
      key: 'category',
      label: 'Category',
      placeholder: 'All categories',
      options: this.categoryOptions(),
      value: this.categoryFilter(),
    },
    {
      key: 'account',
      label: 'Account',
      placeholder: 'All accounts',
      options: this.accountOptions(),
      value: this.accountFilter(),
    },
    {
      key: 'status',
      label: 'Status',
      placeholder: 'All statuses',
      options: EXPENSE_STATUS_OPTIONS,
      value: this.statusFilter(),
    },
  ]);

  readonly columns = computed<DataTableColumn<ExpenseItem>[]>(() => [
    {
      key: 'date',
      label: 'Date',
      type: 'date',
      width: '110px',
    },
    {
      key: 'expenseNo',
      label: 'Expense no',
      width: '130px',
      formatter: (row) => row.expenseNo || '—',
    },
    {
      key: 'category',
      label: 'Category',
      cellTemplate: this.categoryTpl,
    },
    {
      key: 'paidTo',
      label: 'Paid to / Note',
      cellTemplate: this.detailTpl,
    },
    {
      key: 'account',
      label: 'Account',
      formatter: (row) => getAccountName(row.account),
    },
    {
      key: 'amount',
      label: 'Amount',
      align: 'right',
      width: '130px',
      cellTemplate: this.amountTpl,
    },
    {
      key: 'status',
      label: 'Status',
      width: '110px',
      cellTemplate: this.statusTpl,
    },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      width: '100px',
      cellTemplate: this.actionsTpl,
    },
  ]);

  readonly getCategoryName = getCategoryName;
  readonly getExpenseStatusTone = getExpenseStatusTone;
  readonly getExpenseStatusLabel = getExpenseStatusLabel;

  ngOnInit(): void {
    this.loadFilterOptions();
    this.loadDueRemindersCount();
    this.loadExpenses();
  }

  openNew(): void {
    void this.router.navigate(['/money/expenses/new']);
  }

  openRecurring(): void {
    void this.router.navigate(['/money/expenses/recurring']);
  }

  onFiltersChange(state: FilterRowState): void {
    this.search.set(state.search);
    this.fromDate.set(state.fromDate);
    this.toDate.set(state.toDate);
    this.categoryFilter.set(state.selectValues['category'] ?? '');
    this.accountFilter.set(state.selectValues['account'] ?? '');
    this.statusFilter.set(
      (state.selectValues['status'] as ExpenseStatus) ?? '',
    );
    this.currentPage.set(1);
    this.loadExpenses();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadExpenses();
  }

  cancelExpense(row: ExpenseItem): void {
    const dialogRef = this.dialog.open<
      ExpenseCancelDialogComponent,
      { expenseNo: string; categoryName?: string },
      ExpenseCancelDialogResult
    >(ExpenseCancelDialogComponent, {
      width: '440px',
      data: {
        expenseNo: row.expenseNo,
        categoryName: getCategoryName(row.category),
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (!result?.reason) {
          return;
        }
        this.expenseService
          .cancelExpense(row._id, { reason: result.reason })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (!res.success) {
                this.uiService.error(
                  res.message || 'Could not cancel expense.',
                );
                return;
              }
              this.uiService.success(
                'Expense cancelled and cash-out reversed.',
              );
              this.loadExpenses();
            },
            error: (err) => {
              this.uiService.error(
                err?.error?.message || 'Could not cancel expense.',
              );
            },
          });
      });
  }

  private loadFilterOptions(): void {
    this.expenseService
      .getAllCategories({ page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          const items: ExpenseCategoryItem[] = res.data ?? [];
          this.categoryOptions.set(
            items
              .filter((c) => !c.parent)
              .map((c) => ({ label: c.name, value: c._id })),
          );
        },
      });

    this.accountService
      .getAllAccounts({ page: 1, pageSize: 100 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          const items: AccountItem[] = res.data ?? [];
          this.accountOptions.set(
            items.map((a) => ({ label: a.name, value: a._id })),
          );
        },
      });
  }

  private loadDueRemindersCount(): void {
    this.expenseService
      .getRecurringReminders(currentMonthKey())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          const list = res.data ?? [];
          this.dueReminderCount.set(list.length);
        },
      });
  }

  private loadExpenses(): void {
    this.loading.set(true);
    const payload: FilterExpensePayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };

    const search = this.search().trim();
    if (search) payload.search = search;
    if (this.fromDate()) payload.fromDate = this.fromDate();
    if (this.toDate()) payload.toDate = this.toDate();
    if (this.categoryFilter()) payload.category = this.categoryFilter();
    if (this.accountFilter()) payload.account = this.accountFilter();
    if (this.statusFilter()) payload.status = this.statusFilter() as ExpenseStatus;

    this.expenseService
      .getAllExpenses(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.rows.set(res.data ?? []);
          this.totalItems.set(res.count ?? (res.data ?? []).length);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to load expenses.',
          );
        },
      });
  }
}
