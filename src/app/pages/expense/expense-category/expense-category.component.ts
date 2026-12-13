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
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Edit3, LucideAngularModule, Plus, Power } from 'lucide-angular';
import { ExpenseCategoryItem } from '../../../interfaces/common/expense.interface';
import { ExpenseService } from '../../../services/common/expense.service';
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
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';
import { ExpenseNavComponent } from '../expense-nav/expense-nav.component';
import { getCategoryName, getRefId } from '../expense.utils';

@Component({
  selector: 'app-expense-category',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    CanDirective,
    PageHeaderComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    FilterRowComponent,
    DataTableComponent,
    BadgeComponent,
    ExpenseNavComponent,
  ],
  templateUrl: './expense-category.component.html',
  styleUrl: './expense-category.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpenseCategoryComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly expenseService = inject(ExpenseService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly EditIcon = Edit3;
  readonly PowerIcon = Power;

  @ViewChild('nameTpl', { static: true })
  nameTpl!: NonNullable<DataTableColumn<ExpenseCategoryItem>['cellTemplate']>;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<ExpenseCategoryItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<ExpenseCategoryItem>['cellTemplate']>;

  readonly allCategories = signal<ExpenseCategoryItem[]>([]);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly showForm = signal(false);
  readonly editingId = signal<string | null>(null);
  readonly submitted = signal(false);

  readonly search = signal('');
  readonly activeFilter = signal<'' | 'active' | 'inactive'>('');

  readonly canEdit = computed(() =>
    this.permissionService.can('expenses', 'edit'),
  );

  readonly parentOptions = computed<SelectOption<string>[]>(() => {
    const editing = this.editingId();
    return this.allCategories()
      .filter((c) => !c.parent && c._id !== editing)
      .map((c) => ({ label: c.name, value: c._id }));
  });

  readonly filteredRows = computed<ExpenseCategoryItem[]>(() => {
    const q = this.search().trim().toLowerCase();
    const status = this.activeFilter();
    return this.allCategories().filter((cat) => {
      if (status === 'active' && !cat.isActive) return false;
      if (status === 'inactive' && cat.isActive) return false;
      if (!q) return true;
      const parentName = getCategoryName(cat.parent).toLowerCase();
      return (
        cat.name.toLowerCase().includes(q) || parentName.includes(q)
      );
    });
  });

  readonly filterSelects = computed<FilterSelectConfig[]>(() => [
    {
      key: 'status',
      label: 'Status',
      placeholder: 'All statuses',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Inactive', value: 'inactive' },
      ],
      value: this.activeFilter(),
    },
  ]);

  readonly columns = computed<DataTableColumn<ExpenseCategoryItem>[]>(() => [
    {
      key: 'name',
      label: 'Category',
      cellTemplate: this.nameTpl,
    },
    {
      key: 'parent',
      label: 'Type',
      formatter: (row) =>
        row.parent
          ? `Sub-category of ${getCategoryName(row.parent)}`
          : 'Top-level category',
    },
    {
      key: 'isActive',
      label: 'Status',
      width: '110px',
      cellTemplate: this.statusTpl,
    },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      width: '160px',
      cellTemplate: this.actionsTpl,
    },
  ]);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    parent: [''],
  });

  ngOnInit(): void {
    this.loadCategories();
  }

  openAdd(): void {
    this.editingId.set(null);
    this.submitted.set(false);
    this.form.reset({ name: '', parent: '' });
    this.showForm.set(true);
  }

  openEdit(row: ExpenseCategoryItem): void {
    this.editingId.set(row._id);
    this.submitted.set(false);
    this.form.reset({
      name: row.name,
      parent: getRefId(row.parent),
    });
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
  }

  nameError(): string {
    const ctrl = this.form.controls.name;
    if ((!ctrl.touched && !this.submitted()) || !ctrl.errors) {
      return '';
    }
    return 'Category name is required.';
  }

  onFiltersChange(state: FilterRowState): void {
    this.search.set(state.search);
    this.activeFilter.set(
      (state.selectValues['status'] as '' | 'active' | 'inactive') ?? '',
    );
  }

  saveCategory(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid || this.saving()) {
      return;
    }

    const v = this.form.getRawValue();
    const payload = {
      name: v.name.trim(),
      parent: v.parent || null,
    };

    this.saving.set(true);
    const id = this.editingId();
    const req$ = id
      ? this.expenseService.updateCategory(id, payload)
      : this.expenseService.createCategory(payload);

    req$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success) {
          this.uiService.error(
            res.message || 'Could not save category.',
          );
          return;
        }
        this.uiService.success(
          id ? 'Category updated.' : 'Category created.',
        );
        this.closeForm();
        this.loadCategories();
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(
          err?.error?.message || 'Could not save category.',
        );
      },
    });
  }

  toggleActive(row: ExpenseCategoryItem): void {
    this.expenseService
      .setCategoryActive(row._id, !row.isActive)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (!res.success) {
            this.uiService.error(
              res.message || 'Could not update category status.',
            );
            return;
          }
          this.uiService.success(
            row.isActive ? 'Category deactivated.' : 'Category activated.',
          );
          this.loadCategories();
        },
        error: (err) => {
          this.uiService.error(
            err?.error?.message || 'Could not update category status.',
          );
        },
      });
  }

  private loadCategories(): void {
    this.loading.set(true);
    this.expenseService
      .getAllCategories({ page: 1, pageSize: 500 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.allCategories.set(res.data ?? []);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Failed to load expense categories.');
        },
      });
  }
}
