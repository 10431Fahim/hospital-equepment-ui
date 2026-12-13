import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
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
  EffectiveLotFieldSetting,
  LotFieldType,
} from '../../../interfaces/common/lot-field-setting.interface';
import { LotFieldSettingService } from '../../../services/common/lot-field-setting.service';
import { UiService } from '../../../services/core/ui.service';
import {
  ButtonComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

export interface AddCustomFieldDialogData {
  categoryId: string;
  categoryName: string;
}

@Component({
  selector: 'app-add-custom-field-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    ButtonComponent,
    InputComponent,
    SelectComponent,
  ],
  template: `
    <div class="dialog-wrap">
      <div class="dialog-header">
        <h2 class="dialog-title">Add custom lot field</h2>
        <p class="dialog-subtitle">Category: {{ data.categoryName }}</p>
      </div>

      <form class="dialog-form" [formGroup]="form" (ngSubmit)="submit()">
        <app-input
          label="Field name"
          placeholder="e.g. Sterilization method"
          [required]="true"
          [error]="labelError()"
          formControlName="label"
        />

        <app-select
          label="Field type"
          [required]="true"
          [options]="typeOptions"
          formControlName="type"
        />

        @if (form.controls.type.value === 'list') {
          <div class="field-block">
            <label class="field-label" for="custom-field-options">
              List options <span class="required-mark">*</span>
            </label>
            <textarea
              id="custom-field-options"
              class="field-textarea"
              rows="3"
              placeholder="Enter options separated by commas or new lines (e.g. EO, Gamma, Steam)"
              formControlName="optionsText"
            ></textarea>
            @if (optionsError()) {
              <p class="field-error" role="alert">{{ optionsError() }}</p>
            }
          </div>
        }

        <div class="switch-row">
          <label class="switch-label">
            <input type="checkbox" formControlName="enabled" />
            <span>Enabled for this category</span>
          </label>
          <label class="switch-label">
            <input type="checkbox" formControlName="required" />
            <span>Required on purchase &amp; stock entry</span>
          </label>
        </div>

        <div class="dialog-actions">
          <app-button variant="secondary" (clicked)="close()">Cancel</app-button>
          <app-button type="submit" variant="primary" [loading]="saving()">
            Add field
          </app-button>
        </div>
      </form>
    </div>
  `,
  styles: [
    `
      .dialog-wrap {
        padding: var(--space-5);
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
        background-color: var(--color-surface);
        color: var(--color-ink);
      }

      .dialog-title {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
      }

      .dialog-subtitle {
        margin: 4px 0 0 0;
        font-size: 13px;
        color: var(--color-muted);
      }

      .dialog-form {
        display: flex;
        flex-direction: column;
        gap: var(--space-3);
      }

      .field-block {
        display: flex;
        flex-direction: column;
        gap: var(--space-1);
      }

      .field-label {
        font-size: 13px;
        font-weight: 500;
      }

      .required-mark {
        color: var(--color-danger);
      }

      .field-textarea {
        width: 100%;
        padding: var(--space-2) var(--space-3);
        border: var(--border-width) solid var(--color-border);
        border-radius: var(--radius);
        font-family: var(--font-family-base);
        font-size: var(--font-size-body);
        background-color: var(--color-surface);
        color: var(--color-ink);
        resize: vertical;
      }

      .field-error {
        margin: 0;
        font-size: 12px;
        color: var(--color-danger);
      }

      .switch-row {
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
        padding-top: var(--space-1);
      }

      .switch-label {
        display: inline-flex;
        align-items: center;
        gap: var(--space-2);
        font-size: 13px;
        cursor: pointer;
      }

      .dialog-actions {
        display: flex;
        justify-content: flex-end;
        gap: var(--space-2);
        padding-top: var(--space-2);
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddCustomFieldDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly lotFieldSettingService = inject(LotFieldSettingService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<AddCustomFieldDialogComponent, EffectiveLotFieldSetting | null>,
  );
  readonly data = inject<AddCustomFieldDialogData>(MAT_DIALOG_DATA);

  readonly saving = signal(false);
  readonly submitted = signal(false);

  readonly typeOptions: SelectOption<LotFieldType>[] = [
    { label: 'Text', value: 'text' },
    { label: 'Number', value: 'number' },
    { label: 'Date', value: 'date' },
    { label: 'Yes / No', value: 'boolean' },
    { label: 'List (with options)', value: 'list' },
  ];

  readonly form = this.fb.nonNullable.group({
    label: ['', [Validators.required, Validators.maxLength(80)]],
    type: ['text' as LotFieldType, [Validators.required]],
    optionsText: [''],
    enabled: [true],
    required: [false],
  });

  labelError(): string {
    const ctrl = this.form.controls.label;
    if (!ctrl.invalid || (!ctrl.touched && !this.submitted())) return '';
    if (ctrl.hasError('required')) return 'Field name is required.';
    return 'Field name is too long.';
  }

  optionsError(): string {
    if (!this.submitted() || this.form.controls.type.value !== 'list') return '';
    return this.parseOptions().length === 0
      ? 'Enter at least one option for a list field.'
      : '';
  }

  private parseOptions(): string[] {
    return this.form.controls.optionsText.value
      .split(/[\n,]+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  submit(): void {
    this.submitted.set(true);
    if (this.form.invalid || this.saving()) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const options = v.type === 'list' ? this.parseOptions() : [];
    if (v.type === 'list' && options.length === 0) {
      return;
    }

    const required = Boolean(v.required);
    const enabled = required ? true : Boolean(v.enabled);

    this.saving.set(true);
    this.lotFieldSettingService
      .addCustomField({
        categoryId: this.data.categoryId,
        label: v.label.trim(),
        type: v.type,
        options,
        enabled,
        required,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (!res.success || !res.data) {
            this.uiService.error(res.message || 'Could not add custom field.');
            return;
          }
          this.uiService.success(res.message || 'Custom field added.');
          this.dialogRef.close(res.data);
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not add custom field.',
          );
        },
      });
  }

  close(): void {
    this.dialogRef.close(null);
  }
}
