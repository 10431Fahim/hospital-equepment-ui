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
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { switchMap } from 'rxjs';
import { AttributeTypeItem } from '../../../interfaces/common/attribute.interface';
import {
  CategoryItem,
  SaveCategoryPayload,
} from '../../../interfaces/common/category.interface';
import { AttributeService } from '../../../services/common/attribute.service';
import { CategoryService } from '../../../services/common/category.service';
import { UiService } from '../../../services/core/ui.service';
import {
  BadgeComponent,
  ButtonComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

export interface CategoryFormDialogData {
  category?: CategoryItem;
  defaultParentId?: string;
  topLevelCategories: CategoryItem[];
  hasChildren?: boolean;
}

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    BadgeComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
  ],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly categoryService = inject(CategoryService);
  private readonly attributeService = inject(AttributeService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<CategoryFormComponent, boolean>,
  );
  readonly data = inject<CategoryFormDialogData | null>(MAT_DIALOG_DATA, {
    optional: true,
  });

  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly loadingAttributes = signal(false);
  readonly attributeTypes = signal<AttributeTypeItem[]>([]);
  readonly selectedAttributeIds = signal<string[]>([]);

  readonly isEditMode = Boolean(this.data?.category?._id);
  readonly hasChildren = Boolean(this.data?.hasChildren);

  readonly parentOptions = computed<SelectOption<string>[]>(() => {
    const editingId = this.data?.category?._id;
    const parents = (this.data?.topLevelCategories ?? []).filter(
      (cat) => cat._id !== editingId,
    );
    return [
      { label: 'None (Top-level category)', value: '' },
      ...parents.map((cat) => ({
        label: cat.isActive ? cat.name : `${cat.name} (Inactive)`,
        value: cat._id,
      })),
    ];
  });

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    parent: [''],
    isActive: [true],
  });

  ngOnInit(): void {
    const category = this.data?.category;
    if (category) {
      const parentId =
        typeof category.parent === 'object' && category.parent !== null
          ? category.parent._id
          : typeof category.parent === 'string'
            ? category.parent
            : '';
      const attrIds = (category.attributes ?? []).map((attr) =>
        typeof attr === 'object' ? attr._id : attr,
      );
      this.form.patchValue({
        name: category.name ?? '',
        parent: parentId,
        isActive: category.isActive ?? true,
      });
      this.selectedAttributeIds.set(attrIds);
      if (this.hasChildren) {
        this.form.controls.parent.disable({ emitEvent: false });
      }
    } else if (this.data?.defaultParentId) {
      this.form.patchValue({ parent: this.data.defaultParentId });
    }

    this.loadAttributeTypes();
  }

  private loadAttributeTypes(): void {
    this.loadingAttributes.set(true);
    this.attributeService
      .getAllTypes({ page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingAttributes.set(false);
          const all = res.data ?? [];
          const selectedSet = new Set(this.selectedAttributeIds());
          this.attributeTypes.set(
            all.filter((item) => item.isActive || selectedSet.has(item._id)),
          );
        },
        error: () => {
          this.loadingAttributes.set(false);
        },
      });
  }

  isAttributeSelected(id: string): boolean {
    return this.selectedAttributeIds().includes(id);
  }

  toggleAttribute(id: string): void {
    const current = this.selectedAttributeIds();
    if (current.includes(id)) {
      this.selectedAttributeIds.set(current.filter((item) => item !== id));
    } else {
      this.selectedAttributeIds.set([...current, id]);
    }
  }

  clearAttributes(): void {
    this.selectedAttributeIds.set([]);
  }

  getNameError(): string | null {
    const control = this.form.controls.name;
    if (!control.invalid || (!control.touched && !this.submitted())) {
      return null;
    }
    if (control.hasError('required')) {
      return 'Category name is required.';
    }
    if (control.hasError('maxlength')) {
      return 'Maximum 120 characters allowed.';
    }
    return 'Invalid value.';
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const payload: SaveCategoryPayload = {
      name: raw.name.trim(),
      parent: raw.parent ? raw.parent : null,
      attributes: this.selectedAttributeIds(),
    };

    this.saving.set(true);

    if (this.isEditMode && this.data?.category?._id) {
      const categoryId = this.data.category._id;
      const previousActive = this.data.category.isActive ?? true;
      const nextActive = raw.isActive;

      const request$ =
        previousActive !== nextActive
          ? this.categoryService
              .updateCategory(categoryId, payload)
              .pipe(
                switchMap(() =>
                  this.categoryService.setCategoryActive(categoryId, nextActive),
                ),
              )
          : this.categoryService.updateCategory(categoryId, payload);

      request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.saving.set(false);
          if (!res.success) {
            this.uiService.error(res.message || 'Failed to update category.');
            return;
          }
          this.uiService.success('Category updated successfully.');
          this.dialogRef.close(true);
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to update category.',
          );
        },
      });
      return;
    }

    this.categoryService
      .createCategory(payload)
      .pipe(
        switchMap((res) => {
          if (res.success && res.data?._id && !raw.isActive) {
            return this.categoryService.setCategoryActive(res.data._id, false);
          }
          return [res];
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (!res.success) {
            this.uiService.error(res.message || 'Failed to create category.');
            return;
          }
          this.uiService.success('Category created successfully.');
          this.dialogRef.close(true);
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message || 'Failed to create category.',
          );
        },
      });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
