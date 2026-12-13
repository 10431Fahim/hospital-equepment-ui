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
  AttributeTypeItem,
  AttributeValueType,
  SaveAttributeTypePayload,
} from '../../../interfaces/common/attribute.interface';
import { AttributeService } from '../../../services/common/attribute.service';
import { UiService } from '../../../services/core/ui.service';
import {
  ButtonComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

export interface AttributeTypeFormDialogData {
  attributeType?: AttributeTypeItem;
  nextSortOrder?: number;
}

@Component({
  selector: 'app-attribute-type-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    ButtonComponent,
    InputComponent,
    SelectComponent,
  ],
  templateUrl: './attribute-type-form.component.html',
  styleUrl: './attribute-type-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttributeTypeFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly attributeService = inject(AttributeService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<AttributeTypeFormComponent, AttributeTypeItem | null>,
  );
  readonly data = inject<AttributeTypeFormDialogData | null>(MAT_DIALOG_DATA, {
    optional: true,
  });

  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly isEditMode = Boolean(this.data?.attributeType?._id);

  readonly typeOptions: SelectOption<AttributeValueType>[] = [
    { label: 'Number (e.g. 2.5, 26)', value: 'number' },
    { label: 'List / Text (e.g. Blue, Standard)', value: 'list' },
  ];

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(80)]],
    unit: ['', [Validators.maxLength(30)]],
    type: ['number' as AttributeValueType, [Validators.required]],
    sortOrder: [0 as number | string, [Validators.min(0)]],
  });

  ngOnInit(): void {
    const item = this.data?.attributeType;
    if (item) {
      this.form.patchValue({
        name: item.name ?? '',
        unit: item.unit ?? '',
        type: item.type ?? 'number',
        sortOrder: item.sortOrder ?? 0,
      });
    } else if (this.data?.nextSortOrder !== undefined) {
      this.form.patchValue({ sortOrder: this.data.nextSortOrder });
    }
  }

  getError(controlName: 'name' | 'unit' | 'sortOrder'): string | null {
    const control = this.form.controls[controlName];
    if (!control.invalid || (!control.touched && !this.submitted())) {
      return null;
    }
    if (control.hasError('required')) {
      return 'This field is required.';
    }
    if (control.hasError('maxlength')) {
      return 'Value is too long.';
    }
    if (control.hasError('min')) {
      return 'Cannot be negative.';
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
    const sortOrderNum = Number(raw.sortOrder);
    const payload: SaveAttributeTypePayload = {
      name: raw.name.trim(),
      unit: raw.unit.trim(),
      type: raw.type,
      sortOrder: Number.isFinite(sortOrderNum) && sortOrderNum >= 0
        ? Math.floor(sortOrderNum)
        : 0,
    };

    this.saving.set(true);

    const request$ =
      this.isEditMode && this.data?.attributeType?._id
        ? this.attributeService.updateType(this.data.attributeType._id, payload)
        : this.attributeService.createType(payload);

    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success || !res.data) {
          this.uiService.error(
            res.message || 'Failed to save attribute type.',
          );
          return;
        }
        this.uiService.success(
          this.isEditMode
            ? 'Attribute type updated.'
            : 'Attribute type created.',
        );
        this.dialogRef.close(res.data);
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(
          err?.error?.message || 'Failed to save attribute type.',
        );
      },
    });
  }

  onCancel(): void {
    this.dialogRef.close(null);
  }
}
