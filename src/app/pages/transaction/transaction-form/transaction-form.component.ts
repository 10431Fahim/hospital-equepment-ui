import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { AccountItem } from '../../../interfaces/common/account.interface';
import {
  CashInKind,
  CashOutKind,
  CreateTransactionPayload,
  TransferTransactionPayload,
} from '../../../interfaces/common/transaction.interface';
import { AccountService } from '../../../services/common/account.service';
import { TransactionService } from '../../../services/common/transaction.service';
import { UiService } from '../../../services/core/ui.service';
import {
  ButtonComponent,
  DateInputComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
  TabItem,
  TabsComponent,
} from '../../../shared/ui';
import {
  CASH_IN_KIND_OPTIONS,
  CASH_OUT_KIND_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  todayIsoDate,
} from '../transaction.utils';

export type TransactionFormMode = 'in' | 'out' | 'transfer';

export interface TransactionFormDialogData {
  mode?: TransactionFormMode;
  defaultAccountId?: string;
}

type SingleControlName =
  | 'date'
  | 'account'
  | 'kind'
  | 'amount'
  | 'method'
  | 'reference'
  | 'note';

type TransferControlName =
  | 'date'
  | 'fromAccount'
  | 'toAccount'
  | 'amount'
  | 'method'
  | 'reference'
  | 'note';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    TabsComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DateInputComponent,
  ],
  templateUrl: './transaction-form.component.html',
  styleUrl: './transaction-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransactionFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly accountService = inject(AccountService);
  private readonly transactionService = inject(TransactionService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<TransactionFormComponent, boolean>,
  );
  readonly data = inject<TransactionFormDialogData | null>(MAT_DIALOG_DATA, {
    optional: true,
  });

  readonly mode = signal<TransactionFormMode>(this.data?.mode ?? 'in');
  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly accountOptions = signal<SelectOption<string>[]>([]);
  readonly loadingAccounts = signal(false);

  readonly tabs: TabItem[] = [
    { id: 'in', label: 'Cash in' },
    { id: 'out', label: 'Cash out' },
    { id: 'transfer', label: 'Transfer' },
  ];

  readonly methodOptions = PAYMENT_METHOD_OPTIONS;
  readonly cashInKindOptions = CASH_IN_KIND_OPTIONS;
  readonly cashOutKindOptions = CASH_OUT_KIND_OPTIONS;

  readonly singleForm = this.fb.nonNullable.group({
    date: [todayIsoDate(), [Validators.required]],
    account: [this.data?.defaultAccountId ?? '', [Validators.required]],
    kind: ['collection' as CashInKind | CashOutKind, [Validators.required]],
    amount: [
      '' as number | string,
      [Validators.required, Validators.min(1)],
    ],
    method: ['Cash', [Validators.maxLength(80)]],
    reference: ['', [Validators.maxLength(120)]],
    note: ['', [Validators.maxLength(500)]],
    reconciled: [false],
  });

  readonly transferForm = this.fb.nonNullable.group({
    date: [todayIsoDate(), [Validators.required]],
    fromAccount: [this.data?.defaultAccountId ?? '', [Validators.required]],
    toAccount: ['', [Validators.required]],
    amount: [
      '' as number | string,
      [Validators.required, Validators.min(1)],
    ],
    method: ['Bank transfer', [Validators.maxLength(80)]],
    reference: ['', [Validators.maxLength(120)]],
    note: ['', [Validators.maxLength(500)]],
  });

  ngOnInit(): void {
    this.syncKindForMode(this.mode());
    this.loadAccounts();
  }

  onTabChange(tabId: string): void {
    const nextMode = tabId as TransactionFormMode;
    this.mode.set(nextMode);
    this.submitted.set(false);
    this.syncKindForMode(nextMode);
  }

  private syncKindForMode(mode: TransactionFormMode): void {
    if (mode === 'in') {
      const current = this.singleForm.controls.kind.value;
      const isInKind = this.cashInKindOptions.some((o) => o.value === current);
      if (!isInKind) {
        this.singleForm.controls.kind.setValue('collection');
      }
    } else if (mode === 'out') {
      const current = this.singleForm.controls.kind.value;
      const isOutKind = this.cashOutKindOptions.some((o) => o.value === current);
      if (!isOutKind) {
        this.singleForm.controls.kind.setValue('expense');
      }
    }
  }

  private loadAccounts(): void {
    this.loadingAccounts.set(true);
    this.accountService
      .getAllAccounts({ isActive: true, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingAccounts.set(false);
          const list: AccountItem[] = res.data ?? [];
          const options = list.map((acc) => ({
            label: `${acc.name} (${acc.kind === 'mobile' ? 'Mobile' : acc.kind === 'bank' ? 'Bank' : 'Cash'})`,
            value: acc._id,
          }));
          this.accountOptions.set(options);

          if (list.length && !this.singleForm.controls.account.value) {
            this.singleForm.controls.account.setValue(list[0]._id);
          }
          if (list.length && !this.transferForm.controls.fromAccount.value) {
            this.transferForm.controls.fromAccount.setValue(list[0]._id);
          }
          if (list.length > 1 && !this.transferForm.controls.toAccount.value) {
            const firstId = this.transferForm.controls.fromAccount.value;
            const second = list.find((a) => a._id !== firstId) ?? list[1];
            this.transferForm.controls.toAccount.setValue(second._id);
          }
        },
        error: (err) => {
          this.loadingAccounts.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not load active accounts.',
          );
        },
      });
  }

  get currentKindOptions(): SelectOption<CashInKind | CashOutKind>[] {
    return this.mode() === 'in'
      ? this.cashInKindOptions
      : this.cashOutKindOptions;
  }

  getSingleError(name: SingleControlName): string {
    const control = this.singleForm.controls[name];
    if (!control.invalid || (!control.touched && !this.submitted())) {
      return '';
    }
    if (control.hasError('required')) {
      return 'This field is required.';
    }
    if (control.hasError('min')) {
      return 'Amount must be at least 1.';
    }
    return 'Please enter a valid value.';
  }

  getTransferError(name: TransferControlName): string {
    const control = this.transferForm.controls[name];
    if (
      name === 'toAccount' &&
      (control.touched || this.submitted()) &&
      this.transferForm.controls.fromAccount.value &&
      this.transferForm.controls.fromAccount.value === control.value
    ) {
      return 'Destination account must be different from source account.';
    }
    if (!control.invalid || (!control.touched && !this.submitted())) {
      return '';
    }
    if (control.hasError('required')) {
      return 'This field is required.';
    }
    if (control.hasError('min')) {
      return 'Amount must be at least 1.';
    }
    return 'Please enter a valid value.';
  }

  submit(): void {
    this.submitted.set(true);
    if (this.mode() === 'transfer') {
      this.submitTransfer();
      return;
    }
    this.submitSingle();
  }

  private submitSingle(): void {
    this.singleForm.markAllAsTouched();
    if (this.singleForm.invalid) {
      return;
    }

    const raw = this.singleForm.getRawValue();
    const amount = Math.round(Number(raw.amount));
    if (!Number.isFinite(amount) || amount < 1) {
      this.uiService.error('Enter a valid whole-Taka amount (minimum 1).');
      return;
    }

    const payload: CreateTransactionPayload = {
      date: raw.date,
      account: raw.account,
      direction: this.mode() === 'in' ? 'in' : 'out',
      kind: raw.kind,
      amount,
      method: raw.method.trim() || undefined,
      reference: raw.reference.trim() || undefined,
      note: raw.note.trim() || undefined,
      reconciled: raw.reconciled,
    };

    this.saving.set(true);
    this.transactionService
      .createTransaction(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (!res.success) {
            this.uiService.error(res.message || 'Could not save transaction.');
            return;
          }
          this.uiService.success(
            this.mode() === 'in' ? 'Cash in recorded.' : 'Cash out recorded.',
          );
          this.dialogRef.close(true);
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not save transaction.',
          );
        },
      });
  }

  private submitTransfer(): void {
    this.transferForm.markAllAsTouched();
    const raw = this.transferForm.getRawValue();
    if (
      this.transferForm.invalid ||
      (raw.fromAccount && raw.fromAccount === raw.toAccount)
    ) {
      return;
    }

    const amount = Math.round(Number(raw.amount));
    if (!Number.isFinite(amount) || amount < 1) {
      this.uiService.error('Enter a valid whole-Taka amount (minimum 1).');
      return;
    }

    const payload: TransferTransactionPayload = {
      date: raw.date,
      fromAccount: raw.fromAccount,
      toAccount: raw.toAccount,
      amount,
      method: raw.method.trim() || undefined,
      reference: raw.reference.trim() || undefined,
      note: raw.note.trim() || undefined,
    };

    this.saving.set(true);
    this.transactionService
      .transfer(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (!res.success) {
            this.uiService.error(res.message || 'Could not record transfer.');
            return;
          }
          this.uiService.success('Transfer between accounts recorded.');
          this.dialogRef.close(true);
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not record transfer.',
          );
        },
      });
  }

  cancel(): void {
    this.dialogRef.close(false);
  }
}
