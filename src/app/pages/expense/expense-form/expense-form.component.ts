import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { ArrowLeft, LucideAngularModule } from 'lucide-angular';
import { AccountItem } from '../../../interfaces/common/account.interface';
import { AttachmentItem } from '../../../interfaces/common/attachment.interface';
import {
  CreateExpensePayload,
  ExpenseCategoryItem,
} from '../../../interfaces/common/expense.interface';
import { AccountService } from '../../../services/common/account.service';
import { ExpenseService } from '../../../services/common/expense.service';
import { UiService } from '../../../services/core/ui.service';
import {
  ButtonComponent,
  DateInputComponent,
  FileUploadComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';
import {
  PAYMENT_METHOD_OPTIONS,
  todayIsoDate,
} from '../../transaction/transaction.utils';
import { getRefId } from '../expense.utils';

type FormFieldName =
  | 'date'
  | 'category'
  | 'subCategory'
  | 'amount'
  | 'account'
  | 'method'
  | 'paidTo'
  | 'note';

@Component({
  selector: 'app-expense-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DateInputComponent,
    FileUploadComponent,
  ],
  templateUrl: './expense-form.component.html',
  styleUrl: './expense-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpenseFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly expenseService = inject(ExpenseService);
  private readonly accountService = inject(AccountService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly methodOptions = PAYMENT_METHOD_OPTIONS;

  readonly allCategories = signal<ExpenseCategoryItem[]>([]);
  readonly selectedCategoryId = signal('');
  readonly accountOptions = signal<SelectOption<string>[]>([]);
  readonly uploadedReceipts = signal<AttachmentItem[]>([]);

  readonly loadingCategories = signal(false);
  readonly loadingAccounts = signal(false);
  readonly saving = signal(false);
  readonly submitted = signal(false);

  readonly categoryOptions = computed<SelectOption<string>[]>(() =>
    this.allCategories()
      .filter((cat) => !cat.parent && cat.isActive)
      .map((cat) => ({ label: cat.name, value: cat._id })),
  );

  readonly subCategoryOptions = computed<SelectOption<string>[]>(() => {
    const parentId = this.selectedCategoryId();
    if (!parentId) {
      return [];
    }
    return this.allCategories()
      .filter((cat) => getRefId(cat.parent) === parentId && cat.isActive)
      .map((cat) => ({ label: cat.name, value: cat._id }));
  });

  readonly form = this.fb.nonNullable.group({
    date: [todayIsoDate(), [Validators.required]],
    category: ['', [Validators.required]],
    subCategory: [''],
    amount: [null as number | null, [Validators.required, Validators.min(1)]],
    account: ['', [Validators.required]],
    method: ['Cash'],
    paidTo: [''],
    note: [''],
  });

  ngOnInit(): void {
    this.loadCategories();
    this.loadAccounts();

    this.form.controls.category.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((categoryId) => {
        this.selectedCategoryId.set(categoryId || '');
        this.form.controls.subCategory.setValue('');
      });
  }

  onReceiptsChange(items: AttachmentItem[]): void {
    this.uploadedReceipts.set(items);
  }

  fieldError(name: FormFieldName): string {
    const ctrl = this.form.controls[name];
    if (!ctrl || (!ctrl.touched && !this.submitted()) || !ctrl.errors) {
      return '';
    }
    if (ctrl.errors['required']) {
      return 'This field is required.';
    }
    if (ctrl.errors['min']) {
      return 'Amount must be at least 1.';
    }
    return 'Invalid value.';
  }

  goBack(): void {
    void this.router.navigate(['/money/expenses']);
  }

  submit(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid || this.saving()) {
      return;
    }

    const v = this.form.getRawValue();
    const amount = Math.round(Number(v.amount));
    if (!Number.isFinite(amount) || amount < 1) {
      this.uiService.error('Enter a valid amount of at least 1.');
      return;
    }

    const payload: CreateExpensePayload = {
      date: v.date,
      category: v.category,
      subCategory: v.subCategory || null,
      amount,
      account: v.account,
    };

    if (v.method?.trim()) payload.method = v.method.trim();
    if (v.paidTo?.trim()) payload.paidTo = v.paidTo.trim();
    if (v.note?.trim()) payload.note = v.note.trim();

    const attachmentUrls = this.uploadedReceipts()
      .map((a) => a.url)
      .filter((u): u is string => Boolean(u));
    if (attachmentUrls.length > 0) {
      payload.attachments = attachmentUrls;
    }

    this.saving.set(true);
    this.expenseService
      .createExpense(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (!res.success) {
            this.uiService.error(
              res.message || 'Could not save expense.',
            );
            return;
          }
          this.uiService.success(
            'Expense saved and cash-out recorded.',
          );
          this.goBack();
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not save expense. Please try again.',
          );
        },
      });
  }

  private loadCategories(): void {
    this.loadingCategories.set(true);
    this.expenseService
      .getAllCategories({ page: 1, pageSize: 200, isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.allCategories.set(res.data ?? []);
          this.loadingCategories.set(false);
        },
        error: () => {
          this.loadingCategories.set(false);
          this.uiService.error('Failed to load expense categories.');
        },
      });
  }

  private loadAccounts(): void {
    this.loadingAccounts.set(true);
    this.accountService
      .getAllAccounts({ page: 1, pageSize: 100, isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          const items: AccountItem[] = res.data ?? [];
          this.accountOptions.set(
            items.map((a) => ({ label: a.name, value: a._id })),
          );
          if (!this.form.controls.account.value && items.length === 1) {
            this.form.controls.account.setValue(items[0]._id);
          }
          this.loadingAccounts.set(false);
        },
        error: () => {
          this.loadingAccounts.set(false);
          this.uiService.error('Failed to load accounts.');
        },
      });
  }
}
