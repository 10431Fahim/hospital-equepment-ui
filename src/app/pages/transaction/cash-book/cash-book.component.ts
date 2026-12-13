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
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router } from '@angular/router';
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  LucideAngularModule,
} from 'lucide-angular';
import { formatTaka } from '../../../core/utils/money.util';
import { AccountItem } from '../../../interfaces/common/account.interface';
import {
  CashBookLine,
  CashBookResult,
} from '../../../interfaces/common/transaction.interface';
import { AccountService } from '../../../services/common/account.service';
import { TransactionService } from '../../../services/common/transaction.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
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
import {
  TransactionFormComponent,
  TransactionFormMode,
} from '../transaction-form/transaction-form.component';
import { getTransactionKindLabel, todayIsoDate } from '../transaction.utils';

@Component({
  selector: 'app-cash-book',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    LucideAngularModule,
    CanDirective,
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
  templateUrl: './cash-book.component.html',
  styleUrl: './cash-book.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CashBookComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly accountService = inject(AccountService);
  private readonly transactionService = inject(TransactionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly ArrowDownLeftIcon = ArrowDownLeft;
  readonly ArrowUpRightIcon = ArrowUpRight;

  @ViewChild('kindTpl', { static: true })
  kindTpl!: NonNullable<DataTableColumn<CashBookLine>['cellTemplate']>;

  @ViewChild('inAmountTpl', { static: true })
  inAmountTpl!: NonNullable<DataTableColumn<CashBookLine>['cellTemplate']>;

  @ViewChild('outAmountTpl', { static: true })
  outAmountTpl!: NonNullable<DataTableColumn<CashBookLine>['cellTemplate']>;

  @ViewChild('reconciledTpl', { static: true })
  reconciledTpl!: NonNullable<DataTableColumn<CashBookLine>['cellTemplate']>;

  selectedDate = todayIsoDate();
  selectedAccountId = '';

  readonly accountOptions = signal<SelectOption<string>[]>([
    { label: 'All accounts', value: '' },
  ]);
  readonly cashBook = signal<CashBookResult | null>(null);
  readonly loading = signal(false);

  columns: DataTableColumn<CashBookLine>[] = [];

  ngOnInit(): void {
    this.buildColumns();
    this.loadAccounts();
    this.loadCashBook();
  }

  private buildColumns(): void {
    this.columns = [
      { key: 'voucherNo', label: 'Voucher' },
      { key: 'accountName', label: 'Account' },
      {
        key: 'kind',
        label: 'Kind',
        cellTemplate: this.kindTpl,
      },
      {
        key: 'note',
        label: 'Ref / Note',
        hideOnMobile: true,
        formatter: (row) => {
          const parts = [row.method, row.reference, row.note].filter(Boolean);
          return parts.length ? parts.join(' · ') : '—';
        },
      },
      {
        key: 'inAmount',
        label: 'Cash in',
        type: 'money',
        align: 'right',
        cellTemplate: this.inAmountTpl,
      },
      {
        key: 'outAmount',
        label: 'Cash out',
        type: 'money',
        align: 'right',
        cellTemplate: this.outAmountTpl,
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
          this.accountOptions.set([
            { label: 'All accounts', value: '' },
            ...items.map((a) => ({ label: a.name, value: a._id })),
          ]);
        },
        error: () => {
          // Keep default "All accounts" option.
        },
      });
  }

  loadCashBook(): void {
    this.loading.set(true);
    this.transactionService
      .getCashBook({
        date: this.selectedDate || todayIsoDate(),
        account: this.selectedAccountId || undefined,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (!res.success) {
            this.uiService.error(res.message || 'Could not load cash book.');
            return;
          }
          this.cashBook.set(res.data ?? null);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not load cash book.',
          );
        },
      });
  }

  setToday(): void {
    this.selectedDate = todayIsoDate();
    this.loadCashBook();
  }

  setYesterday(): void {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    this.selectedDate = `${y}-${m}-${day}`;
    this.loadCashBook();
  }

  openQuickForm(mode: TransactionFormMode): void {
    const ref = this.dialog.open(TransactionFormComponent, {
      data: {
        mode,
        defaultAccountId: this.selectedAccountId || undefined,
      },
      maxWidth: '95vw',
    });
    ref
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((saved) => {
        if (saved) {
          this.loadCashBook();
        }
      });
  }

  goToTransactions(): void {
    this.router.navigate(['/money/transactions']);
  }

  getKindLabel(line: CashBookLine): string {
    return getTransactionKindLabel(line.kind);
  }

  formatTakaValue(amount: number): string {
    return formatTaka(amount);
  }

  formatLineNote(line: CashBookLine): string {
    return [line.method, line.reference, line.note].filter(Boolean).join(' · ');
  }
}
