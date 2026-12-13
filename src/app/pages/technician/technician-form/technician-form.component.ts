import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
} from '@angular/core';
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
  SaveTechnicianPayload,
  TechnicianItem,
} from '../../../interfaces/common/technician.interface';
import { TechnicianService } from '../../../services/common/technician.service';
import { UiService } from '../../../services/core/ui.service';
import { ButtonComponent, InputComponent } from '../../../shared/ui';

export interface TechnicianFormDialogData {
  technician?: TechnicianItem;
}

type TechnicianFormControlName =
  | 'name'
  | 'phone'
  | 'defaultPay'
  | 'openingBalance'
  | 'note';

@Component({
  selector: 'app-technician-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    ButtonComponent,
    InputComponent,
  ],
  templateUrl: './technician-form.component.html',
  styleUrl: './technician-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechnicianFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly technicianService = inject(TechnicianService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<TechnicianFormComponent, boolean>,
  );
  readonly data = inject<TechnicianFormDialogData | null>(MAT_DIALOG_DATA, {
    optional: true,
  });

  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly isEditMode = Boolean(this.data?.technician?._id);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(160)]],
    phone: ['', [Validators.maxLength(30)]],
    defaultPay: [0 as number | string, [Validators.min(0)]],
    openingBalance: [0 as number | string],
    note: ['', [Validators.maxLength(500)]],
    isActive: [true],
  });

  ngOnInit(): void {
    const technician = this.data?.technician;
    if (technician) {
      this.form.patchValue({
        name: technician.name ?? '',
        phone: technician.phone ?? '',
        defaultPay: technician.defaultPay ?? 0,
        openingBalance: technician.openingBalance ?? 0,
        note: technician.note ?? '',
        isActive: technician.isActive ?? true,
      });
    }
  }

  getError(controlName: TechnicianFormControlName): string {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || (!ctrl.touched && !this.submitted())) {
      return '';
    }

    if (ctrl.errors['required']) {
      if (controlName === 'name') {
        return 'Please enter the technician name.';
      }
      return 'This field is required.';
    }

    if (ctrl.errors['min']) {
      if (controlName === 'defaultPay') {
        return 'Default pay cannot be negative.';
      }
      return 'Value cannot be negative.';
    }

    if (ctrl.errors['maxlength']) {
      switch (controlName) {
        case 'name':
          return 'Technician name is too long (maximum 160 characters).';
        case 'phone':
          return 'Phone number is too long (maximum 30 characters).';
        case 'note':
          return 'Note is too long (maximum 500 characters).';
        default:
          return 'This text is too long.';
      }
    }

    return 'Please check this field.';
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const technician = this.data?.technician;

    if (this.isEditMode && technician && technician.isActive && !raw.isActive) {
      this.uiService
        .confirm({
          title: 'Deactivate technician',
          message: `Deactivate ${technician.name}? They will no longer appear in new case entry.`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .subscribe((confirmed) => {
          if (confirmed) {
            this.saveTechnician(raw, technician._id);
          }
        });
      return;
    }

    this.saveTechnician(raw, technician?._id);
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  private toNumber(value: number | string, roundInteger = false): number {
    if (value === '' || value === null || value === undefined) {
      return 0;
    }
    const parsed = Number(value);
    if (Number.isNaN(parsed)) {
      return 0;
    }
    return roundInteger ? Math.round(parsed) : parsed;
  }

  private saveTechnician(
    raw: ReturnType<typeof this.form.getRawValue>,
    technicianId?: string,
  ): void {
    this.saving.set(true);

    const payload: SaveTechnicianPayload = {
      name: raw.name.trim(),
      phone: raw.phone.trim() || undefined,
      defaultPay: this.toNumber(raw.defaultPay, true),
      openingBalance: this.toNumber(raw.openingBalance, true),
      note: raw.note.trim() || undefined,
      ...(this.isEditMode ? { isActive: raw.isActive } : {}),
    };

    const request$ =
      this.isEditMode && technicianId
        ? this.technicianService.updateTechnician(technicianId, payload)
        : this.technicianService.createTechnician(payload);

    request$.subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.uiService.success(
            res.message ||
              (this.isEditMode
                ? 'Technician updated.'
                : 'Technician created.'),
          );
          this.dialogRef.close(true);
        } else {
          this.uiService.error(
            res.message ||
              (this.isEditMode
                ? 'Could not update technician.'
                : 'Could not create technician.'),
          );
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(
          err?.error?.message ||
            (this.isEditMode
              ? 'Could not update technician. Please try again.'
              : 'Could not create technician. Please try again.'),
        );
      },
    });
  }
}
