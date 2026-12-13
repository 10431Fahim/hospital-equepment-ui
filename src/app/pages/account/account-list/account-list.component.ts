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
  BookOpen,
  CheckCircle2,
  FileSpreadsheet,
  LucideAngularModule,
  Pencil,
  Plus,
  XCircle,
} from 'lucide-angular';
import { formatTaka } from '../../../core/utils/money.util';
import {
  AccountBalancesSummary,
  AccountItem,
  AccountKind,
  FilterAccountPayload,
} from '../../../interfaces/common/account.interface';
import { AccountService } from '../../../services/common/account.service';
import { TransactionService } from '../../../services/common/transaction.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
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
import { AccountFormComponent } from '../account-form/account-form.component';

@Component({
  selector: 'app-account-list',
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
    TakaPipe,
  ],
  templateUrl: './account-list.component.html',
  styleUrl: './account-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly accountService = inject(AccountService);
  private readonly transactionService = inject(TransactionService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly CheckCircleIcon = CheckCircle2;
  readonly XCircleIcon = XCircle;
  readonly BookOpenIcon = BookOpen;
  readonly FileSpreadsheetIcon = FileSpreadsheet;

  @ViewChild('kindTpl', { static: true })
  kindTpl!: NonNullable<DataTableColumn<AccountItem>['cellTemplate']>;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<AccountItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<AccountItem>['cellTemplate']>;

  readonly rows = signal<AccountItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);
  readonly balancesSummary = signal<AccountBalancesSummary | null>(null);

  readonly canSeeBank = computed(() => this.permissionService.canSeeBank());

  readonly cashTotal = computed(() =>
    (this.balancesSummary()?.accounts ?? [])
      .filter((a) => a.kind === 'cash')
      .reduce((sum, a) => sum + a.balance, 0),
  );

  readonly bankTotal = computed(() =>
    (this.balancesSummary()?.accounts ?? [])
      .filter((a) => a.kind === 'bank')
      .reduce((sum, a) => sum + a.balance, 0),
  );

  readonly mobileTotal = computed(() =>
    (this.balancesSummary()?.accounts ?? [])
      .filter((a) => a.kind === 'mobile')
      .reduce((sum, a) => sum + a.balance, 0),
  );

  private search = '';
  private kindFilter: AccountKind | '' = '';
  private activeFilter = '';

  readonly filterSelects: FilterSelectConfig[] = [
    {
      key: 'kind',
      label: 'Type',
      placeholder: 'All types',
      options: [
        { label: 'All types', value: '' },
        { label: 'Cash in hand', value: 'cash' },
        { label: 'Bank', value: 'bank' },
        { label: 'Mobile banking', value: 'mobile' },
      ],
    },
    {
      key: 'active',
      label: 'Status',
      placeholder: 'All',
      options: [
        { label: 'All', value: '' },
        { label: 'Active', value: 'true' },
        { label: 'Inactive', value: 'false' },
      ],
    },
  ];

  columns: DataTableColumn<AccountItem>[] = [];

  ngOnInit(): void {
    this.buildColumns();
    this.loadAccounts();
    if (this.canSeeBank()) {
      this.loadBalancesSummary();
    }
  }

  private buildColumns(): void {
    const showBalances = this.canSeeBank();
    const cols: DataTableColumn<AccountItem>[] = [
      { key: 'name', label: 'Account' },
      {
        key: 'kind',
        label: 'Type',
        cellTemplate: this.kindTpl,
      },
      {
        key: 'details',
        label: 'Details',
        hideOnMobile: true,
        formatter: (row) => this.formatDetails(row),
      },
    ];

    if (showBalances) {
      cols.push(
        {
          key: 'openingBalance',
          label: 'Opening',
          type: 'money',
          align: 'right',
          hideOnMobile: true,
          formatter: (row) => formatTaka(row.openingBalance ?? 0),
        },
        {
          key: 'balance',
          label: 'Live balance',
          type: 'money',
          align: 'right',
          formatter: (row) => formatTaka(row.balance ?? 0),
        },
      );
    }

    cols.push(
      {
        key: 'isActive',
        label: 'Status',
        cellTemplate: this.statusTpl,
      },
      {
        key: 'actions',
        label: 'Actions',
        align: 'right',
        cellTemplate: this.actionsTpl,
      },
    );

    this.columns = cols;
  }

  loadAccounts(): void {
    this.loading.set(true);
    const filter: FilterAccountPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };
    if (this.search.trim()) {
      filter.search = this.search.trim();
    }
    if (this.kindFilter) {
      filter.kind = this.kindFilter;
    }
    if (this.activeFilter === 'true') {
      filter.isActive = true;
    } else if (this.activeFilter === 'false') {
      filter.isActive = false;
    }

    this.accountService
      .getAllAccounts(filter)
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
            err?.error?.message || 'Could not load accounts.',
          );
        },
      });
  }

  private loadBalancesSummary(): void {
    this.transactionService
      .getBalances()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (res.success && res.data) {
            this.balancesSummary.set(res.data);
          }
        },
        error: () => {
          // Summary strip is supplementary; list error handling covers failures.
        },
      });
  }

  onFilterChange(state: FilterRowState): void {
    this.search = state.search;
    this.kindFilter = (state.selectValues['kind'] as AccountKind) || '';
    this.activeFilter = state.selectValues['active'] || '';
    this.currentPage.set(1);
    this.loadAccounts();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadAccounts();
  }

  openNewAccount(): void {
    const ref = this.dialog.open(AccountFormComponent, {
      data: {},
      maxWidth: '95vw',
    });
    ref
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((saved) => {
        if (saved) {
          this.loadAccounts();
          if (this.canSeeBank()) {
            this.loadBalancesSummary();
          }
        }
      });
  }

  openEditAccount(account: AccountItem, event?: MouseEvent): void {
    event?.stopPropagation();
    const ref = this.dialog.open(AccountFormComponent, {
      data: { account },
      maxWidth: '95vw',
    });
    ref
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((saved) => {
        if (saved) {
          this.loadAccounts();
          if (this.canSeeBank()) {
            this.loadBalancesSummary();
          }
        }
      });
  }

  toggleActive(account: AccountItem, event: MouseEvent): void {
    event.stopPropagation();
    const nextActive = !account.isActive;
    const actionLabel = nextActive ? 'activate' : 'deactivate';
    this.uiService
      .confirm({
        title: nextActive ? 'Activate account' : 'Deactivate account',
        message: `Are you sure you want to ${actionLabel} "${account.name}"?`,
        confirmLabel: nextActive ? 'Activate' : 'Deactivate',
        tone: nextActive ? 'primary' : 'danger',
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((confirmed) => {
        if (!confirmed) {
          return;
        }
        this.accountService
          .setAccountActive(account._id, nextActive)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (!res.success) {
                this.uiService.error(
                  res.message || 'Could not update account status.',
                );
                return;
              }
              this.uiService.success(
                nextActive ? 'Account activated.' : 'Account deactivated.',
              );
              this.loadAccounts();
            },
            error: (err) => {
              this.uiService.error(
                err?.error?.message || 'Could not update account status.',
              );
            },
          });
      });
  }

  openCashBook(): void {
    this.router.navigate(['/money/cash-book']);
  }

  openStatement(account?: AccountItem, event?: MouseEvent): void {
    event?.stopPropagation();
    this.router.navigate(['/money/statements'], {
      queryParams: account?._id ? { account: account._id } : undefined,
    });
  }

  getKindLabel(kind: AccountKind): string {
    if (kind === 'bank') {
      return 'Bank';
    }
    if (kind === 'mobile') {
      return 'Mobile banking';
    }
    return 'Cash';
  }

  getKindTone(kind: AccountKind): BadgeTone {
    if (kind === 'bank') {
      return 'accent';
    }
    if (kind === 'mobile') {
      return 'positive';
    }
    return 'neutral';
  }

  private formatDetails(row: AccountItem): string {
    if (row.kind === 'bank') {
      const parts = [
        row.bankName,
        row.branch,
        row.lastDigits ? `•••• ${row.lastDigits}` : '',
      ].filter(Boolean);
      return parts.length ? parts.join(' · ') : '—';
    }
    if (row.kind === 'mobile') {
      const parts = [
        row.accountName,
        row.lastDigits ? `•••• ${row.lastDigits}` : '',
      ].filter(Boolean);
      return parts.length ? parts.join(' · ') : '—';
    }
    return 'Cash in hand';
  }
}
