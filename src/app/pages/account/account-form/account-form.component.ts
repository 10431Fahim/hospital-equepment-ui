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
import {
  AccountItem,
  AccountKind,
  SaveAccountPayload,
} from '../../../interfaces/common/account.interface';
import { AccountService } from '../../../services/common/account.service';
import { UiService } from '../../../services/core/ui.service';
import {
  ButtonComponent,
  DateInputComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

export interface AccountFormDialogData {
  account?: AccountItem;
}

type AccountControlName =
  | 'name'
  | 'kind'
  | 'bankName'
  | 'branch'
  | 'accountName'
  | 'lastDigits'
  | 'openingBalance'
  | 'openingDate';

@Component({
  selector: 'app-account-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DateInputComponent,
  ],
  templateUrl: './account-form.component.html',
  styleUrl: './account-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly accountService = inject(AccountService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<AccountFormComponent, boolean>,
  );
  readonly data = inject<AccountFormDialogData | null>(MAT_DIALOG_DATA, {
    optional: true,
  });

  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly isEditMode = Boolean(this.data?.account?._id);

  readonly kindOptions: SelectOption<AccountKind>[] = [
    { label: 'Cash in hand', value: 'cash' },
    { label: 'Bank account', value: 'bank' },
    { label: 'Mobile banking (bKash / Nagad)', value: 'mobile' },
  ];

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    kind: ['cash' as AccountKind, [Validators.required]],
    bankName: ['', [Validators.maxLength(120)]],
    branch: ['', [Validators.maxLength(120)]],
    accountName: ['', [Validators.maxLength(120)]],
    lastDigits: [
      '',
      [Validators.maxLength(4), Validators.pattern(/^\d{0,4}$/)],
    ],
    openingBalance: [0 as number | string],
    openingDate: [this.todayIso()],
  });

  ngOnInit(): void {
    const account = this.data?.account;
    if (account) {
      this.form.patchValue({
        name: account.name ?? '',
        kind: account.kind ?? 'cash',
        bankName: account.bankName ?? '',
        branch: account.branch ?? '',
        accountName: account.accountName ?? '',
        lastDigits: account.lastDigits ?? '',
        openingBalance: account.openingBalance ?? 0,
        openingDate: this.toIsoDate(account.openingDate) || this.todayIso(),
      });
    }
  }

  get selectedKind(): AccountKind {
    return this.form.controls.kind.value;
  }

  getError(controlName: AccountControlName): string {
    const control = this.form.controls[controlName];
    if (!control.invalid || (!control.touched && !this.submitted())) {
      return '';
    }
    if (control.hasError('required')) {
      return 'This field is required.';
    }
    if (control.hasError('pattern') && controlName === 'lastDigits') {
      return 'Enter at most 4 digits only (never a full account number).';
    }
    if (control.hasError('maxlength')) {
      return 'Value is too long.';
    }
    return 'Please enter a valid value.';
  }

  submit(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }

    const raw = this.form.getRawValue();
    const kind = raw.kind;
    const openingBalanceRaw = Number(raw.openingBalance);
    const openingBalance = Number.isFinite(openingBalanceRaw)
      ? Math.round(openingBalanceRaw)
      : 0;

    const payload: SaveAccountPayload = {
      name: raw.name.trim(),
      kind,
      openingBalance,
      openingDate: raw.openingDate || undefined,
    };

    if (kind === 'bank') {
      payload.bankName = raw.bankName.trim();
      payload.branch = raw.branch.trim();
      payload.accountName = raw.accountName.trim();
      payload.lastDigits = raw.lastDigits.trim();
    } else if (kind === 'mobile') {
      payload.accountName = raw.accountName.trim();
      payload.lastDigits = raw.lastDigits.trim();
      payload.bankName = '';
      payload.branch = '';
    } else {
      payload.bankName = '';
      payload.branch = '';
      payload.accountName = '';
      payload.lastDigits = '';
    }

    this.saving.set(true);
    const request$ =
      this.isEditMode && this.data?.account?._id
        ? this.accountService.updateAccount(this.data.account._id, payload)
        : this.accountService.createAccount(payload);

    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success) {
          this.uiService.error(res.message || 'Could not save account.');
          return;
        }
        this.uiService.success(
          this.isEditMode ? 'Account updated.' : 'Account created.',
        );
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(
          err?.error?.message || 'Could not save account. Please try again.',
        );
      },
    });
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  private todayIso(): string {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  private toIsoDate(value?: string | Date): string {
    if (!value) {
      return '';
    }
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      return '';
    }
    return parsed.toISOString().slice(0, 10);
  }
}
