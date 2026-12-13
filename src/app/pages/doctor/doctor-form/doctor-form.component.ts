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
  DoctorHospitalRef,
  DoctorItem,
  DoctorTitle,
  SaveDoctorPayload,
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
} from '../../../shared/ui';

export interface DoctorFormDialogData {
  doctor?: DoctorItem;
}

type DoctorFormControlName =
  | 'name'
  | 'title'
  | 'speciality'
  | 'phone'
  | 'hospitals'
  | 'defaultCommission'
  | 'openingBalance'
  | 'note';

@Component({
  selector: 'app-doctor-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    ButtonComponent,
    InputComponent,
    SelectComponent,
  ],
  templateUrl: './doctor-form.component.html',
  styleUrl: './doctor-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DoctorFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly doctorService = inject(DoctorService);
  private readonly hospitalService = inject(HospitalService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<DoctorFormComponent, boolean>,
  );
  readonly data = inject<DoctorFormDialogData | null>(MAT_DIALOG_DATA, {
    optional: true,
  });

  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly loadingHospitals = signal(false);
  readonly hospitals = signal<HospitalItem[]>([]);
  readonly hospitalSearch = signal('');
  readonly isEditMode = Boolean(this.data?.doctor?._id);

  readonly titleOptions: SelectOption<DoctorTitle>[] = DOCTOR_TITLES.map(
    (title) => ({
      label: title,
      value: title,
    }),
  );

  readonly filteredHospitals = computed(() => {
    const query = this.hospitalSearch().trim().toLowerCase();
    const list = this.hospitals();
    if (!query) {
      return list;
    }
    return list.filter(
      (h) =>
        h.name.toLowerCase().includes(query) ||
        (h.shortName && h.shortName.toLowerCase().includes(query)),
    );
  });

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(160)]],
    title: ['Dr.' as DoctorTitle, [Validators.required]],
    speciality: ['', [Validators.maxLength(120)]],
    phone: ['', [Validators.maxLength(30)]],
    hospitals: [[] as string[], [Validators.required]],
    defaultCommission: [0 as number | string, [Validators.min(0)]],
    openingBalance: [0 as number | string],
    note: ['', [Validators.maxLength(500)]],
    isActive: [true],
  });

  ngOnInit(): void {
    const doctor = this.data?.doctor;
    if (doctor) {
      this.form.patchValue({
        name: doctor.name ?? '',
        title: doctor.title ?? 'Dr.',
        speciality: doctor.speciality ?? '',
        phone: doctor.phone ?? '',
        hospitals: this.extractHospitalIds(doctor.hospitals),
        defaultCommission: doctor.defaultCommission ?? 0,
        openingBalance: doctor.openingBalance ?? 0,
        note: doctor.note ?? '',
        isActive: doctor.isActive ?? true,
      });
    }

    this.loadHospitals();
  }

  get selectedHospitalIds(): string[] {
    return this.form.controls.hospitals.value ?? [];
  }

  isHospitalSelected(hospitalId: string): boolean {
    return this.selectedHospitalIds.includes(hospitalId);
  }

  toggleHospital(hospitalId: string): void {
    const current = this.selectedHospitalIds;
    const next = current.includes(hospitalId)
      ? current.filter((id) => id !== hospitalId)
      : [...current, hospitalId];

    this.form.controls.hospitals.setValue(next);
    this.form.controls.hospitals.markAsTouched();
    this.form.controls.hospitals.updateValueAndValidity();
  }

  onHospitalSearch(event: Event): void {
    this.hospitalSearch.set((event.target as HTMLInputElement).value);
  }

  getError(controlName: DoctorFormControlName): string {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || (!ctrl.touched && !this.submitted())) {
      return '';
    }

    if (ctrl.errors['required']) {
      switch (controlName) {
        case 'name':
          return 'Please enter the doctor name.';
        case 'title':
          return 'Please select a title.';
        case 'hospitals':
          return 'Please select at least one hospital.';
        default:
          return 'This field is required.';
      }
    }

    if (ctrl.errors['min']) {
      if (controlName === 'defaultCommission') {
        return 'Default commission cannot be negative.';
      }
      return 'Value cannot be negative.';
    }

    if (ctrl.errors['maxlength']) {
      switch (controlName) {
        case 'name':
          return 'Doctor name is too long (maximum 160 characters).';
        case 'speciality':
          return 'Speciality is too long (maximum 120 characters).';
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
    const doctor = this.data?.doctor;

    if (this.isEditMode && doctor && doctor.isActive && !raw.isActive) {
      this.uiService
        .confirm({
          title: 'Deactivate doctor',
          message: `Deactivate ${doctor.title} ${doctor.name}? They will no longer appear in new case entry.`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .subscribe((confirmed) => {
          if (confirmed) {
            this.saveDoctor(raw, doctor._id);
          }
        });
      return;
    }

    this.saveDoctor(raw, doctor?._id);
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  private loadHospitals(): void {
    this.loadingHospitals.set(true);
    this.hospitalService.getAllHospitals({ pageSize: 200 }).subscribe({
      next: (res) => {
        this.loadingHospitals.set(false);
        if (res.success) {
          const all = res.data ?? [];
          const selected = new Set(this.selectedHospitalIds);
          const visible = all.filter((h) => h.isActive || selected.has(h._id));
          this.hospitals.set(visible);
        } else {
          this.uiService.error(res.message || 'Could not load hospitals.');
        }
      },
      error: () => {
        this.loadingHospitals.set(false);
        this.uiService.error('Could not load hospitals.');
      },
    });
  }

  private extractHospitalIds(
    refs: Array<string | DoctorHospitalRef> | undefined,
  ): string[] {
    if (!Array.isArray(refs)) {
      return [];
    }
    return refs
      .map((item) => (typeof item === 'string' ? item : item?._id))
      .filter((id): id is string => Boolean(id));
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

  private saveDoctor(
    raw: ReturnType<typeof this.form.getRawValue>,
    doctorId?: string,
  ): void {
    this.saving.set(true);

    const payload: SaveDoctorPayload = {
      name: raw.name.trim(),
      title: raw.title,
      speciality: raw.speciality.trim() || undefined,
      phone: raw.phone.trim() || undefined,
      hospitals: raw.hospitals,
      defaultCommission: this.toNumber(raw.defaultCommission, true),
      openingBalance: this.toNumber(raw.openingBalance, true),
      note: raw.note.trim() || undefined,
      ...(this.isEditMode ? { isActive: raw.isActive } : {}),
    };

    const request$ =
      this.isEditMode && doctorId
        ? this.doctorService.updateDoctor(doctorId, payload)
        : this.doctorService.createDoctor(payload);

    request$.subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.uiService.success(
            res.message ||
              (this.isEditMode ? 'Doctor updated.' : 'Doctor created.'),
          );
          this.dialogRef.close(true);
        } else {
          this.uiService.error(
            res.message ||
              (this.isEditMode
                ? 'Could not update doctor.'
                : 'Could not create doctor.'),
          );
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(
          err?.error?.message ||
            (this.isEditMode
              ? 'Could not update doctor. Please try again.'
              : 'Could not create doctor. Please try again.'),
        );
      },
    });
  }
}
