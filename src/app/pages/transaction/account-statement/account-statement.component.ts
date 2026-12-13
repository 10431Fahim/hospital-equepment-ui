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
import { ArrowLeft, LucideAngularModule } from 'lucide-angular';
import { formatTaka } from '../../../core/utils/money.util';
import { AccountItem } from '../../../interfaces/common/account.interface';
import {
  AccountStatementResult,
  AccountStatementRow,
} from '../../../interfaces/common/transaction.interface';
import { AccountService } from '../../../services/common/account.service';
import { TransactionService } from '../../../services/common/transaction.service';
import { UiService } from '../../../services/core/ui.service';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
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
} from '../../../shared/ui';
import { getTransactionKindLabel, todayIsoDate } from '../transaction.utils';

@Component({
  selector: 'app-account-statement',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    DateInputComponent,
    SelectComponent,
    DataTableComponent,
    EmptyStateComponent,
    BadgeComponent,
    TakaPipe,
    DateDmyPipe,
  ],
  templateUrl: './account-statement.component.html',
  styleUrl: './account-statement.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountStatementComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly accountService = inject(AccountService);
  private readonly transactionService = inject(TransactionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;

  @ViewChild('kindTpl', { static: true })
  kindTpl!: NonNullable<DataTableColumn<AccountStatementRow>['cellTemplate']>;

  @ViewChild('inTpl', { static: true })
  inTpl!: NonNullable<DataTableColumn<AccountStatementRow>['cellTemplate']>;

  @ViewChild('outTpl', { static: true })
  outTpl!: NonNullable<DataTableColumn<AccountStatementRow>['cellTemplate']>;

  @ViewChild('runningTpl', { static: true })
  runningTpl!: NonNullable<
    DataTableColumn<AccountStatementRow>['cellTemplate']
  >;

  @ViewChild('reconciledTpl', { static: true })
  reconciledTpl!: NonNullable<
    DataTableColumn<AccountStatementRow>['cellTemplate']
  >;

  selectedAccountId = '';
  fromDate = this.firstDayOfMonthIso();
  toDate = todayIsoDate();

  readonly accountOptions = signal<SelectOption<string>[]>([]);
  readonly statement = signal<AccountStatementResult | null>(null);
  readonly loading = signal(false);

  columns: DataTableColumn<AccountStatementRow>[] = [];

  ngOnInit(): void {
    this.buildColumns();
    const queryAccount =
      this.route.snapshot.queryParamMap.get('account') || '';
    if (queryAccount) {
      this.selectedAccountId = queryAccount;
    }
    this.loadAccounts();
  }

  private buildColumns(): void {
    this.columns = [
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
        formatter: (row) => this.formatRowNote(row) || '—',
      },
      {
        key: 'inAmount',
        label: 'In',
        type: 'money',
        align: 'right',
        cellTemplate: this.inTpl,
      },
      {
        key: 'outAmount',
        label: 'Out',
        type: 'money',
        align: 'right',
        cellTemplate: this.outTpl,
      },
      {
        key: 'runningBalance',
        label: 'Balance',
        type: 'money',
        align: 'right',
        cellTemplate: this.runningTpl,
      },
      {
        key: 'reconciled',
        label: 'Reconciled',
        cellTemplate: this.reconciledTpl,
      },
    ];
  }

  private loadAccounts(): void {
    this.accountService
      .getAllAccounts({ pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          const items: AccountItem[] = res.data ?? [];
          this.accountOptions.set(
            items.map((a) => ({ label: a.name, value: a._id })),
          );
          if (!this.selectedAccountId && items.length > 0) {
            this.selectedAccountId = items[0]._id;
          }
          if (this.selectedAccountId) {
            this.loadStatement();
          }
        },
        error: (err) => {
          this.uiService.error(
            err?.error?.message || 'Could not load accounts.',
          );
        },
      });
  }

  loadStatement(): void {
    if (!this.selectedAccountId) {
      return;
    }
    this.loading.set(true);
    this.transactionService
      .getAccountStatement({
        account: this.selectedAccountId,
        from: this.fromDate || undefined,
        to: this.toDate || undefined,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (!res.success) {
            this.uiService.error(
              res.message || 'Could not load account statement.',
            );
            return;
          }
          this.statement.set(res.data ?? null);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not load account statement.',
          );
        },
      });
  }

  setThisMonth(): void {
    this.fromDate = this.firstDayOfMonthIso();
    this.toDate = todayIsoDate();
    this.loadStatement();
  }

  setLast30Days(): void {
    const d = new Date();
    d.setDate(d.getDate() - 29);
    this.fromDate = this.toIso(d);
    this.toDate = todayIsoDate();
    this.loadStatement();
  }

  setAllDates(): void {
    this.fromDate = '';
    this.toDate = '';
    this.loadStatement();
  }

  goToAccounts(): void {
    this.router.navigate(['/money/accounts']);
  }

  getKindLabel(row: AccountStatementRow): string {
    return getTransactionKindLabel(row.kind);
  }

  formatRowNote(row: AccountStatementRow): string {
    return [row.method, row.reference, row.note].filter(Boolean).join(' · ');
  }

  formatTakaValue(amount: number): string {
    return formatTaka(amount);
  }

  private firstDayOfMonthIso(): string {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
  }

  private toIso(d: Date): string {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
}
