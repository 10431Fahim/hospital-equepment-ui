import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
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
  DOCTOR_TITLES,
  DoctorItem,
  DoctorTitle,
} from '../../../interfaces/common/doctor.interface';
import { HospitalItem } from '../../../interfaces/common/hospital.interface';
import { DoctorService } from '../../../services/common/doctor.service';
import { HospitalService } from '../../../services/common/hospital.service';
import { UiService } from '../../../services/core/ui.service';
import {
  ButtonComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
} from '../../ui';

export interface QuickAddDoctorDialogData {
  hospitalId?: string;
}

type QuickAddDoctorControlName = 'title' | 'name' | 'hospital';

@Component({
  selector: 'app-quick-add-doctor',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    ButtonComponent,
    InputComponent,
    SelectComponent,
  ],
  templateUrl: './quick-add-doctor.component.html',
  styleUrl: './quick-add-doctor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuickAddDoctorComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly doctorService = inject(DoctorService);
  private readonly hospitalService = inject(HospitalService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<QuickAddDoctorComponent, DoctorItem | null>,
  );
  readonly data = inject<QuickAddDoctorDialogData | null>(MAT_DIALOG_DATA, {
    optional: true,
  });

  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly hospitals = signal<HospitalItem[]>([]);

  readonly titleOptions: SelectOption<DoctorTitle>[] = DOCTOR_TITLES.map(
    (title) => ({
      label: title,
      value: title,
    }),
  );

  readonly hospitalOptions = computed<SelectOption<string>[]>(() =>
    this.hospitals().map((hospital) => ({
      label: hospital.shortName
        ? `${hospital.name} (${hospital.shortName})`
        : hospital.name,
      value: hospital._id,
    })),
  );

  readonly form = this.fb.nonNullable.group({
    title: ['Dr.' as DoctorTitle, [Validators.required]],
    name: ['', [Validators.required, Validators.maxLength(160)]],
    hospital: ['', [Validators.required]],
  });

  ngOnInit(): void {
    if (this.data?.hospitalId) {
      this.form.patchValue({ hospital: this.data.hospitalId });
    }
    this.loadHospitals();
  }

  getError(controlName: QuickAddDoctorControlName): string {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || (!ctrl.touched && !this.submitted())) {
      return '';
    }

    if (ctrl.errors['required']) {
      switch (controlName) {
        case 'title':
          return 'Please select a title.';
        case 'name':
          return 'Please enter the doctor name.';
        case 'hospital':
          return 'Please select a hospital.';
        default:
          return 'This field is required.';
      }
    }

    if (ctrl.errors['maxlength'] && controlName === 'name') {
      return 'Doctor name is too long (maximum 160 characters).';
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

    this.doctorService
      .quickAddDoctor({
        name: raw.name.trim(),
        title: raw.title,
        hospital: raw.hospital,
      })
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success && res.data) {
            this.uiService.success(res.message || 'Doctor added.');
            this.dialogRef.close(res.data);
          } else {
            this.uiService.error(res.message || 'Could not add doctor.');
          }
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not add doctor. Please try again.',
          );
        },
      });
  }

  cancel(): void {
    this.dialogRef.close(null);
  }

  private loadHospitals(): void {
    this.hospitalService
      .getAllHospitals({ isActive: true, pageSize: 200 })
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.hospitals.set(res.data ?? []);
          } else {
            this.uiService.error(res.message || 'Could not load hospitals.');
          }
        },
        error: () => {
          this.uiService.error('Could not load hospitals.');
        },
      });
  }
}
