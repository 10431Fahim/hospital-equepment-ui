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
  HospitalChargeRuleType,
  HospitalItem,
  SaveHospitalPayload,
} from '../../../interfaces/common/hospital.interface';
import { HospitalService } from '../../../services/common/hospital.service';
import { UiService } from '../../../services/core/ui.service';
import {
  ButtonComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

export interface HospitalFormDialogData {
  hospital?: HospitalItem;
}

type HospitalFormControlName =
  | 'name'
  | 'shortName'
  | 'address'
  | 'phone'
  | 'contactPerson'
  | 'defaultChargeType'
  | 'defaultChargeValue'
  | 'specialDiscountPercent'
  | 'defaultDoctorPay'
  | 'defaultTechnicianPay'
  | 'openingBalance'
  | 'note';

@Component({
  selector: 'app-hospital-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    ButtonComponent,
    InputComponent,
    SelectComponent,
  ],
  templateUrl: './hospital-form.component.html',
  styleUrl: './hospital-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HospitalFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly hospitalService = inject(HospitalService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<HospitalFormComponent, boolean>,
  );
  readonly data = inject<HospitalFormDialogData | null>(MAT_DIALOG_DATA, {
    optional: true,
  });

  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly isEditMode = Boolean(this.data?.hospital?._id);

  readonly chargeTypeOptions: SelectOption<HospitalChargeRuleType>[] = [
    { label: 'Percent of gross (%)', value: 'percent' },
    { label: 'Fixed amount (৳)', value: 'fixed' },
  ];

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(160)]],
    shortName: ['', [Validators.maxLength(40)]],
    phone: ['', [Validators.maxLength(30)]],
    contactPerson: ['', [Validators.maxLength(120)]],
    address: ['', [Validators.maxLength(300)]],
    defaultChargeType: ['percent' as HospitalChargeRuleType, [Validators.required]],
    defaultChargeValue: [0 as number | string, [Validators.required, Validators.min(0), Validators.max(100)]],
    hasSpecialDiscount: [false],
    specialDiscountPercent: [0 as number | string],
    defaultDoctorPay: [0 as number | string, [Validators.min(0)]],
    defaultTechnicianPay: [0 as number | string, [Validators.min(0)]],
    openingBalance: [0 as number | string],
    note: ['', [Validators.maxLength(500)]],
    isActive: [true],
  });

  ngOnInit(): void {
    const hospital = this.data?.hospital;
    if (hospital) {
      this.form.patchValue({
        name: hospital.name ?? '',
        shortName: hospital.shortName ?? '',
        phone: hospital.phone ?? '',
        contactPerson: hospital.contactPerson ?? '',
        address: hospital.address ?? '',
        defaultChargeType: hospital.defaultChargeType ?? 'percent',
        defaultChargeValue: hospital.defaultChargeValue ?? 0,
        hasSpecialDiscount: Boolean(hospital.hasSpecialDiscount),
        specialDiscountPercent: hospital.specialDiscountPercent ?? 0,
        defaultDoctorPay: hospital.defaultDoctorPay ?? 0,
        defaultTechnicianPay: hospital.defaultTechnicianPay ?? 0,
        openingBalance: hospital.openingBalance ?? 0,
        note: hospital.note ?? '',
        isActive: hospital.isActive ?? true,
      });
    }

    this.syncChargeValueValidators(this.form.controls.defaultChargeType.value);
    this.syncSpecialDiscountValidators(this.form.controls.hasSpecialDiscount.value);

    this.form.controls.defaultChargeType.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((type) => this.syncChargeValueValidators(type));

    this.form.controls.hasSpecialDiscount.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((enabled) => this.syncSpecialDiscountValidators(enabled));
  }

  get isPercentCharge(): boolean {
    return this.form.controls.defaultChargeType.value === 'percent';
  }

  get hasSpecialDiscount(): boolean {
    return this.form.controls.hasSpecialDiscount.value;
  }

  getError(controlName: HospitalFormControlName): string {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || (!ctrl.touched && !this.submitted())) {
      return '';
    }

    if (ctrl.errors['required']) {
      switch (controlName) {
        case 'name':
          return 'Please enter the hospital name.';
        case 'defaultChargeType':
          return 'Please select a default charge rule.';
        case 'defaultChargeValue':
          return 'Please enter the default charge value.';
        case 'specialDiscountPercent':
          return 'Please enter the special discount percentage.';
        default:
          return 'This field is required.';
      }
    }

    if (ctrl.errors['min']) {
      switch (controlName) {
        case 'defaultChargeValue':
          return 'Charge value cannot be negative.';
        case 'specialDiscountPercent':
          return 'Special discount cannot be negative.';
        case 'defaultDoctorPay':
          return 'Default doctor pay cannot be negative.';
        case 'defaultTechnicianPay':
          return 'Default technician pay cannot be negative.';
        default:
          return 'Value cannot be negative.';
      }
    }

    if (ctrl.errors['max']) {
      if (controlName === 'defaultChargeValue') {
        return 'Charge percentage cannot exceed 100%.';
      }
      if (controlName === 'specialDiscountPercent') {
        return 'Special discount cannot exceed 100%.';
      }
    }

    if (ctrl.errors['maxlength']) {
      switch (controlName) {
        case 'name':
          return 'Hospital name is too long (maximum 160 characters).';
        case 'shortName':
          return 'Short name is too long (maximum 40 characters).';
        case 'phone':
          return 'Phone number is too long (maximum 30 characters).';
        case 'contactPerson':
          return 'Contact person is too long (maximum 120 characters).';
        case 'address':
          return 'Address is too long (maximum 300 characters).';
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
    const hospital = this.data?.hospital;

    if (this.isEditMode && hospital && hospital.isActive && !raw.isActive) {
      this.uiService
        .confirm({
          title: 'Deactivate hospital',
          message: `Deactivate ${hospital.name}? It will no longer appear in new case entry.`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .subscribe((confirmed) => {
          if (confirmed) {
            this.saveHospital(raw, hospital._id);
          }
        });
      return;
    }

    this.saveHospital(raw, hospital?._id);
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  private syncChargeValueValidators(type: HospitalChargeRuleType): void {
    const ctrl = this.form.controls.defaultChargeValue;
    if (type === 'percent') {
      ctrl.setValidators([Validators.required, Validators.min(0), Validators.max(100)]);
    } else {
      ctrl.setValidators([Validators.required, Validators.min(0)]);
    }
    ctrl.updateValueAndValidity({ emitEvent: false });
  }

  private syncSpecialDiscountValidators(enabled: boolean): void {
    const ctrl = this.form.controls.specialDiscountPercent;
    if (enabled) {
      ctrl.setValidators([Validators.required, Validators.min(0), Validators.max(100)]);
    } else {
      ctrl.clearValidators();
    }
    ctrl.updateValueAndValidity({ emitEvent: false });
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

  private saveHospital(
    raw: ReturnType<typeof this.form.getRawValue>,
    hospitalId?: string,
  ): void {
    this.saving.set(true);

    const payload: SaveHospitalPayload = {
      name: raw.name.trim(),
      shortName: raw.shortName.trim() || undefined,
      phone: raw.phone.trim() || undefined,
      contactPerson: raw.contactPerson.trim() || undefined,
      address: raw.address.trim() || undefined,
      defaultChargeType: raw.defaultChargeType,
      defaultChargeValue: this.toNumber(
        raw.defaultChargeValue,
        raw.defaultChargeType === 'fixed',
      ),
      hasSpecialDiscount: raw.hasSpecialDiscount,
      specialDiscountPercent: raw.hasSpecialDiscount
        ? this.toNumber(raw.specialDiscountPercent, false)
        : 0,
      defaultDoctorPay: this.toNumber(raw.defaultDoctorPay, true),
      defaultTechnicianPay: this.toNumber(raw.defaultTechnicianPay, true),
      openingBalance: this.toNumber(raw.openingBalance, true),
      note: raw.note.trim() || undefined,
      ...(this.isEditMode ? { isActive: raw.isActive } : {}),
    };

    const request$ =
      this.isEditMode && hospitalId
        ? this.hospitalService.updateHospital(hospitalId, payload)
        : this.hospitalService.createHospital(payload);

    request$.subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.uiService.success(
            res.message ||
              (this.isEditMode ? 'Hospital updated.' : 'Hospital created.'),
          );
          this.dialogRef.close(true);
        } else {
          this.uiService.error(
            res.message ||
              (this.isEditMode
                ? 'Could not update hospital.'
                : 'Could not create hospital.'),
          );
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(
          err?.error?.message ||
            (this.isEditMode
              ? 'Could not update hospital. Please try again.'
              : 'Could not create hospital. Please try again.'),
        );
      },
    });
  }
}
