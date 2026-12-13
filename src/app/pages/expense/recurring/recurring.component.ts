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
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  BellRing,
  CheckCircle2,
  Edit3,
  LucideAngularModule,
  Plus,
  Power,
} from 'lucide-angular';
import { AccountItem } from '../../../interfaces/common/account.interface';
import {
  ConfirmRecurringExpensePayload,
  ExpenseCategoryItem,
  RecurringExpenseItem,
  RecurringReminderItem,
} from '../../../interfaces/common/expense.interface';
import { AccountService } from '../../../services/common/account.service';
import { ExpenseService } from '../../../services/common/expense.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  ButtonComponent,
  DateInputComponent,
  EmptyStateComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
  TabItem,
  TabsComponent,
} from '../../../shared/ui';
import { todayIsoDate } from '../../transaction/transaction.utils';
import { ExpenseNavComponent } from '../expense-nav/expense-nav.component';
import {
  currentMonthKey,
  getAccountName,
  getCategoryName,
  getRefId,
} from '../expense.utils';

@Component({
  selector: 'app-recurring',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    LucideAngularModule,
    CanDirective,
    PageHeaderComponent,
    TabsComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DateInputComponent,
    BadgeComponent,
    EmptyStateComponent,
    ExpenseNavComponent,
    DateDmyPipe,
    TakaPipe,
  ],
  templateUrl: './recurring.component.html',
  styleUrl: './recurring.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecurringComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly expenseService = inject(ExpenseService);
  private readonly accountService = inject(AccountService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly BellRingIcon = BellRing;
  readonly CheckCircleIcon = CheckCircle2;
  readonly EditIcon = Edit3;
  readonly PowerIcon = Power;

  readonly activeSection = signal<'reminders' | 'templates'>('reminders');
  readonly month = signal(currentMonthKey());

  readonly reminders = signal<RecurringReminderItem[]>([]);
  readonly loadingReminders = signal(false);

  readonly templates = signal<RecurringExpenseItem[]>([]);
  readonly loadingTemplates = signal(false);

  readonly allCategories = signal<ExpenseCategoryItem[]>([]);
  readonly selectedCategoryId = signal('');
  readonly accountOptions = signal<SelectOption<string>[]>([]);

  readonly showTemplateForm = signal(false);
  readonly editingTemplateId = signal<string | null>(null);
  readonly savingTemplate = signal(false);
  readonly submittedTemplate = signal(false);

  readonly confirmingReminderId = signal<string | null>(null);
  readonly submittingConfirm = signal(false);

  readonly canCreate = computed(() =>
    this.permissionService.can('expenses', 'create'),
  );
  readonly canEdit = computed(() =>
    this.permissionService.can('expenses', 'edit'),
  );

  readonly sectionTabs = computed<TabItem[]>(() => [
    {
      id: 'reminders',
      label: 'Monthly reminders',
      count: this.reminders().length,
    },
    {
      id: 'templates',
      label: 'Recurring templates',
      count: this.templates().length,
    },
  ]);

  readonly categoryOptions = computed<SelectOption<string>[]>(() =>
    this.allCategories()
      .filter((c) => !c.parent && c.isActive)
      .map((c) => ({ label: c.name, value: c._id })),
  );

  readonly subCategoryOptions = computed<SelectOption<string>[]>(() => {
    const parentId = this.selectedCategoryId();
    if (!parentId) return [];
    return this.allCategories()
      .filter((c) => getRefId(c.parent) === parentId && c.isActive)
      .map((c) => ({ label: c.name, value: c._id }));
  });

  readonly templateForm = this.fb.nonNullable.group({
    title: ['', [Validators.required]],
    category: ['', [Validators.required]],
    subCategory: [''],
    amount: [null as number | null, [Validators.required, Validators.min(1)]],
    account: ['', [Validators.required]],
    dayOfMonth: [1, [Validators.required, Validators.min(1), Validators.max(31)]],
    paidTo: [''],
    note: [''],
  });

  readonly confirmForm = this.fb.nonNullable.group({
    date: [todayIsoDate(), [Validators.required]],
    amount: [1, [Validators.required, Validators.min(1)]],
    account: ['', [Validators.required]],
    paidTo: [''],
    note: [''],
  });

  readonly getCategoryName = getCategoryName;
  readonly getAccountName = getAccountName;

  ngOnInit(): void {
    this.loadCategories();
    this.loadAccounts();
    this.loadReminders();
    this.loadTemplates();

    this.templateForm.controls.category.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((categoryId) => {
        this.selectedCategoryId.set(categoryId || '');
        this.templateForm.controls.subCategory.setValue('');
      });
  }

  onSectionChange(tabId: string): void {
    this.activeSection.set(
      tabId === 'templates' ? 'templates' : 'reminders',
    );
  }

  onMonthChange(newMonth: string): void {
    if (!newMonth) return;
    this.month.set(newMonth);
    this.confirmingReminderId.set(null);
    this.loadReminders();
  }

  // ---------------------------------------------------------------------------
  // Reminders (Confirm & Create)
  // ---------------------------------------------------------------------------

  startConfirm(reminder: RecurringReminderItem): void {
    this.confirmingReminderId.set(reminder._id);
    this.confirmForm.reset({
      date: todayIsoDate(),
      amount: reminder.amount,
      account: getRefId(reminder.account),
      paidTo: reminder.paidTo || '',
      note: reminder.note || '',
    });
  }

  cancelConfirm(): void {
    this.confirmingReminderId.set(null);
  }

  submitConfirm(reminder: RecurringReminderItem): void {
    this.confirmForm.markAllAsTouched();
    if (this.confirmForm.invalid || this.submittingConfirm()) {
      return;
    }

    const v = this.confirmForm.getRawValue();
    const amount = Math.round(Number(v.amount));
    if (!Number.isFinite(amount) || amount < 1) {
      this.uiService.error('Enter a valid amount of at least 1.');
      return;
    }

    const payload: ConfirmRecurringExpensePayload = {
      month: this.month(),
      date: v.date,
      amount,
      account: v.account,
      paidTo: v.paidTo.trim() || undefined,
      note: v.note.trim() || undefined,
    };

    this.submittingConfirm.set(true);
    this.expenseService
      .confirmRecurring(reminder._id, payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.submittingConfirm.set(false);
          if (!res.success) {
            this.uiService.error(
              res.message || 'Could not confirm recurring expense.',
            );
            return;
          }
          this.confirmingReminderId.set(null);
          this.uiService.success(
            'Expense created and cash-out recorded.',
          );
          this.loadReminders();
        },
        error: (err) => {
          this.submittingConfirm.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not confirm recurring expense.',
          );
        },
      });
  }

  // ---------------------------------------------------------------------------
  // Templates CRUD
  // ---------------------------------------------------------------------------

  openAddTemplate(): void {
    this.activeSection.set('templates');
    this.editingTemplateId.set(null);
    this.submittedTemplate.set(false);
    this.selectedCategoryId.set('');
    this.templateForm.reset({
      title: '',
      category: '',
      subCategory: '',
      amount: null,
      account: '',
      dayOfMonth: 1,
      paidTo: '',
      note: '',
    });
    this.showTemplateForm.set(true);
  }

  openEditTemplate(item: RecurringExpenseItem): void {
    this.editingTemplateId.set(item._id);
    this.submittedTemplate.set(false);
    const catId = getRefId(item.category);
    this.selectedCategoryId.set(catId);
    this.templateForm.reset({
      title: item.title,
      category: catId,
      subCategory: getRefId(item.subCategory),
      amount: item.amount,
      account: getRefId(item.account),
      dayOfMonth: item.dayOfMonth,
      paidTo: item.paidTo || '',
      note: item.note || '',
    });
    this.showTemplateForm.set(true);
  }

  closeTemplateForm(): void {
    this.showTemplateForm.set(false);
    this.editingTemplateId.set(null);
  }

  templateError(
    field: 'title' | 'category' | 'amount' | 'account' | 'dayOfMonth',
  ): string {
    const ctrl = this.templateForm.controls[field];
    if (!ctrl || (!ctrl.touched && !this.submittedTemplate()) || !ctrl.errors) {
      return '';
    }
    if (ctrl.errors['required']) return 'This field is required.';
    if (ctrl.errors['min']) return 'Value is too low.';
    if (ctrl.errors['max']) return 'Day of month must be 1 to 31.';
    return 'Invalid value.';
  }

  saveTemplate(): void {
    this.submittedTemplate.set(true);
    this.templateForm.markAllAsTouched();
    if (this.templateForm.invalid || this.savingTemplate()) {
      return;
    }

    const v = this.templateForm.getRawValue();
    const payload = {
      title: v.title.trim(),
      category: v.category,
      subCategory: v.subCategory || null,
      amount: Math.round(Number(v.amount)),
      account: v.account,
      dayOfMonth: Math.round(Number(v.dayOfMonth)),
      paidTo: v.paidTo.trim() || undefined,
      note: v.note.trim() || undefined,
    };

    this.savingTemplate.set(true);
    const id = this.editingTemplateId();
    const req$ = id
      ? this.expenseService.updateRecurring(id, payload)
      : this.expenseService.createRecurring(payload);

    req$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.savingTemplate.set(false);
        if (!res.success) {
          this.uiService.error(
            res.message || 'Could not save recurring expense.',
          );
          return;
        }
        this.uiService.success(
          id ? 'Recurring expense updated.' : 'Recurring expense created.',
        );
        this.closeTemplateForm();
        this.loadTemplates();
        this.loadReminders();
      },
      error: (err) => {
        this.savingTemplate.set(false);
        this.uiService.error(
          err?.error?.message || 'Could not save recurring expense.',
        );
      },
    });
  }

  toggleTemplateActive(item: RecurringExpenseItem): void {
    this.expenseService
      .setRecurringActive(item._id, !item.isActive)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (!res.success) {
            this.uiService.error(
              res.message || 'Could not update status.',
            );
            return;
          }
          this.uiService.success(
            item.isActive
              ? 'Recurring expense paused.'
              : 'Recurring expense activated.',
          );
          this.loadTemplates();
          this.loadReminders();
        },
        error: (err) => {
          this.uiService.error(
            err?.error?.message || 'Could not update status.',
          );
        },
      });
  }

  private loadReminders(): void {
    this.loadingReminders.set(true);
    this.expenseService
      .getRecurringReminders(this.month())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.reminders.set(res.data ?? []);
          this.loadingReminders.set(false);
        },
        error: () => {
          this.loadingReminders.set(false);
          this.uiService.error(
            'Failed to load recurring reminders.',
          );
        },
      });
  }

  private loadTemplates(): void {
    this.loadingTemplates.set(true);
    this.expenseService
      .getAllRecurring({ page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.templates.set(res.data ?? []);
          this.loadingTemplates.set(false);
        },
        error: () => {
          this.loadingTemplates.set(false);
          this.uiService.error(
            'Failed to load recurring templates.',
          );
        },
      });
  }

  private loadCategories(): void {
    this.expenseService
      .getAllCategories({ page: 1, pageSize: 200, isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.allCategories.set(res.data ?? []);
        },
      });
  }

  private loadAccounts(): void {
    this.accountService
      .getAllAccounts({ page: 1, pageSize: 100, isActive: true })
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
}
