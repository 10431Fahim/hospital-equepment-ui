import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { TechnicianItem } from '../../../interfaces/common/technician.interface';
import { TechnicianService } from '../../../services/common/technician.service';
import { UiService } from '../../../services/core/ui.service';
import { ButtonComponent, InputComponent } from '../../ui';

type QuickAddTechnicianControlName = 'name' | 'phone';

@Component({
  selector: 'app-quick-add-technician',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    ButtonComponent,
    InputComponent,
  ],
  templateUrl: './quick-add-technician.component.html',
  styleUrl: './quick-add-technician.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuickAddTechnicianComponent {
  private readonly fb = inject(FormBuilder);
  private readonly technicianService = inject(TechnicianService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<QuickAddTechnicianComponent, TechnicianItem | null>,
  );

  readonly saving = signal(false);
  readonly submitted = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(160)]],
    phone: ['', [Validators.maxLength(30)]],
  });

  getError(controlName: QuickAddTechnicianControlName): string {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || (!ctrl.touched && !this.submitted())) {
      return '';
    }

    if (ctrl.errors['required'] && controlName === 'name') {
      return 'Please enter the technician name.';
    }

    if (ctrl.errors['maxlength']) {
      switch (controlName) {
        case 'name':
          return 'Technician name is too long (maximum 160 characters).';
        case 'phone':
          return 'Phone number is too long (maximum 30 characters).';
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
    this.saving.set(true);

    this.technicianService
      .quickAddTechnician({
        name: raw.name.trim(),
        phone: raw.phone.trim() || undefined,
      })
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success && res.data) {
            this.uiService.success(res.message || 'Technician added.');
            this.dialogRef.close(res.data);
          } else {
            this.uiService.error(res.message || 'Could not add technician.');
          }
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message ||
              'Could not add technician. Please try again.',
          );
        },
      });
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
