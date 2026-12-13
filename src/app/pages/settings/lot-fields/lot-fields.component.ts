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
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import {
  CheckCircle2,
  LucideAngularModule,
  Plus,
  Save,
  XCircle,
} from 'lucide-angular';
import { CategoryItem } from '../../../interfaces/common/category.interface';
import {
  EffectiveLotFieldSetting,
  LotFieldConfig,
  LotFieldType,
} from '../../../interfaces/common/lot-field-setting.interface';
import { CategoryService } from '../../../services/common/category.service';
import { LotFieldSettingService } from '../../../services/common/lot-field-setting.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import {
  BadgeComponent,
  ButtonComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';
import {
  AddCustomFieldDialogComponent,
  AddCustomFieldDialogData,
} from './add-custom-field-dialog.component';

const FIELD_TYPE_LABELS: Record<LotFieldType, string> = {
  text: 'Text',
  number: 'Number',
  date: 'Date',
  boolean: 'Yes / No',
  list: 'List',
};

@Component({
  selector: 'app-lot-fields',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    LucideAngularModule,
    BadgeComponent,
    ButtonComponent,
    SelectComponent,
  ],
  templateUrl: './lot-fields.component.html',
  styleUrl: './lot-fields.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LotFieldsComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly categoryService = inject(CategoryService);
  private readonly lotFieldSettingService = inject(LotFieldSettingService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);
  private readonly dialog = inject(MatDialog);

  readonly PlusIcon = Plus;
  readonly SaveIcon = Save;
  readonly CheckCircleIcon = CheckCircle2;
  readonly XCircleIcon = XCircle;

  readonly categories = signal<CategoryItem[]>([]);
  readonly selectedCategoryId = signal<string>('');
  readonly fields = signal<LotFieldConfig[]>([]);
  readonly serialTracking = signal<boolean>(false);
  readonly loadingCategories = signal(false);
  readonly loadingSettings = signal(false);
  readonly saving = signal(false);
  readonly dirty = signal(false);

  readonly canEdit = computed(() =>
    this.permissionService.can('settings', 'edit'),
  );
  readonly canCreate = computed(() =>
    this.permissionService.can('settings', 'create'),
  );

  readonly categoryOptions = computed<SelectOption<string>[]>(() => {
    const all = this.categories().filter((c) => c.isActive);
    const byId = new Map(all.map((c) => [c._id, c]));

    return all
      .map((cat) => {
        const parentId =
          typeof cat.parent === 'object' && cat.parent !== null
            ? cat.parent._id
            : typeof cat.parent === 'string'
              ? cat.parent
              : '';
        const parentName = parentId ? byId.get(parentId)?.name : '';
        const label = parentName ? `${parentName} > ${cat.name}` : cat.name;
        return { label, value: cat._id };
      })
      .sort((a, b) => a.label.localeCompare(b.label));
  });

  readonly selectedCategoryName = computed(() => {
    const id = this.selectedCategoryId();
    return (
      this.categoryOptions().find((opt) => opt.value === id)?.label || ''
    );
  });

  ngOnInit(): void {
    this.loadCategories();
  }

  private loadCategories(): void {
    this.loadingCategories.set(true);
    this.categoryService
      .getAllCategories({ page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingCategories.set(false);
          if (!res.success) {
            this.uiService.error(res.message || 'Could not load categories.');
            return;
          }
          const list = res.data ?? [];
          this.categories.set(list);
          const first = this.categoryOptions()[0];
          if (first && !this.selectedCategoryId()) {
            this.onCategoryChange(first.value);
          }
        },
        error: () => {
          this.loadingCategories.set(false);
          this.uiService.error('Could not load categories.');
        },
      });
  }

  onCategoryChange(categoryId: string): void {
    this.selectedCategoryId.set(categoryId);
    this.dirty.set(false);
    if (!categoryId) {
      this.fields.set([]);
      this.serialTracking.set(false);
      return;
    }
    this.loadCategorySetting(categoryId);
  }

  private loadCategorySetting(categoryId: string): void {
    this.loadingSettings.set(true);
    this.lotFieldSettingService
      .getByCategory(categoryId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingSettings.set(false);
          if (!res.success || !res.data) {
            this.uiService.error(
              res.message || 'Could not load lot field settings.',
            );
            return;
          }
          this.applySetting(res.data);
        },
        error: () => {
          this.loadingSettings.set(false);
          this.uiService.error('Could not load lot field settings.');
        },
      });
  }

  private applySetting(setting: EffectiveLotFieldSetting): void {
    this.fields.set(
      (setting.fields ?? []).map((f) => ({
        ...f,
        options: [...(f.options ?? [])],
      })),
    );
    this.serialTracking.set(Boolean(setting.serialTracking));
    this.dirty.set(false);
  }

  formatFieldType(field: LotFieldConfig): string {
    const base = FIELD_TYPE_LABELS[field.type] ?? field.type;
    if (field.type === 'list' && field.options?.length > 0) {
      return `${base} (${field.options.join(', ')})`;
    }
    return base;
  }

  onSerialTrackingChange(next: boolean): void {
    this.serialTracking.set(next);
    this.dirty.set(true);
  }

  onToggleEnabled(key: string, enabled: boolean): void {
    this.fields.update((list) =>
      list.map((field) => {
        if (field.key !== key) return field;
        return {
          ...field,
          enabled,
          required: enabled ? field.required : false,
        };
      }),
    );
    this.dirty.set(true);
  }

  onToggleRequired(key: string, required: boolean): void {
    this.fields.update((list) =>
      list.map((field) => {
        if (field.key !== key) return field;
        return {
          ...field,
          enabled: required ? true : field.enabled,
          required,
        };
      }),
    );
    this.dirty.set(true);
  }

  saveChanges(): void {
    const categoryId = this.selectedCategoryId();
    if (!categoryId || this.saving() || !this.canEdit()) return;

    this.saving.set(true);
    this.lotFieldSettingService
      .updateSetting(categoryId, {
        fields: this.fields(),
        serialTracking: this.serialTracking(),
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (!res.success || !res.data) {
            this.uiService.error(
              res.message || 'Could not save lot field settings.',
            );
            return;
          }
          this.applySetting(res.data);
          this.uiService.success(res.message || 'Lot field settings saved.');
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not save lot field settings.',
          );
        },
      });
  }

  openAddCustomField(): void {
    const categoryId = this.selectedCategoryId();
    if (!categoryId || !this.canCreate()) return;

    const data: AddCustomFieldDialogData = {
      categoryId,
      categoryName: this.selectedCategoryName(),
    };

    const ref = this.dialog.open(AddCustomFieldDialogComponent, {
      width: '480px',
      maxWidth: '94vw',
      data,
    });

    ref
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((updated) => {
        if (updated) {
          this.applySetting(updated);
        }
      });
  }

  toggleCustomFieldActive(field: LotFieldConfig): void {
    const categoryId = this.selectedCategoryId();
    if (!categoryId || !field.isCustom || !this.canEdit()) return;

    const currentlyActive = field.isActive !== false;
    if (currentlyActive) {
      this.uiService
        .confirm({
          title: 'Deactivate custom field',
          message: `Deactivate custom field "${field.label}"?`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((confirmed) => {
          if (confirmed) {
            this.lotFieldSettingService
              .deactivateCustomField({ categoryId, key: field.key })
              .pipe(takeUntilDestroyed(this.destroyRef))
              .subscribe({
                next: (res) => {
                  if (res.success && res.data) {
                    this.applySetting(res.data);
                    this.uiService.success(
                      res.message || 'Custom field deactivated.',
                    );
                  } else {
                    this.uiService.error(
                      res.message || 'Could not deactivate custom field.',
                    );
                  }
                },
                error: (err) => {
                  this.uiService.error(
                    err?.error?.message || 'Could not deactivate custom field.',
                  );
                },
              });
          }
        });
      return;
    }

    this.lotFieldSettingService
      .updateCustomField({
        categoryId,
        key: field.key,
        isActive: true,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (res.success && res.data) {
            this.applySetting(res.data);
            this.uiService.success(res.message || 'Custom field activated.');
          } else {
            this.uiService.error(
              res.message || 'Could not activate custom field.',
            );
          }
        },
        error: (err) => {
          this.uiService.error(
            err?.error?.message || 'Could not activate custom field.',
          );
        },
      });
  }
}
