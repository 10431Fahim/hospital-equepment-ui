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
  SaveSupplierPayload,
  SupplierItem,
} from '../../../interfaces/common/supplier.interface';
import { SupplierService } from '../../../services/common/supplier.service';
import { UiService } from '../../../services/core/ui.service';
import { ButtonComponent, InputComponent } from '../../../shared/ui';

export interface SupplierFormDialogData {
  supplier?: SupplierItem;
}

type SupplierFormControlName =
  | 'name'
  | 'address'
  | 'phone'
  | 'contactPerson'
  | 'country'
  | 'openingBalance'
  | 'note';

@Component({
  selector: 'app-supplier-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    ButtonComponent,
    InputComponent,
  ],
  templateUrl: './supplier-form.component.html',
  styleUrl: './supplier-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SupplierFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly supplierService = inject(SupplierService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<SupplierFormComponent, boolean>,
  );
  readonly data = inject<SupplierFormDialogData | null>(MAT_DIALOG_DATA, {
    optional: true,
  });

  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly isEditMode = Boolean(this.data?.supplier?._id);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(160)]],
    address: ['', [Validators.maxLength(300)]],
    phone: ['', [Validators.maxLength(30)]],
    contactPerson: ['', [Validators.maxLength(120)]],
    country: ['', [Validators.maxLength(80)]],
    openingBalance: [0 as number | string],
    note: ['', [Validators.maxLength(500)]],
    isActive: [true],
  });

  ngOnInit(): void {
    const supplier = this.data?.supplier;
    if (supplier) {
      this.form.patchValue({
        name: supplier.name ?? '',
        address: supplier.address ?? '',
        phone: supplier.phone ?? '',
        contactPerson: supplier.contactPerson ?? '',
        country: supplier.country ?? '',
        openingBalance: supplier.openingBalance ?? 0,
        note: supplier.note ?? '',
        isActive: supplier.isActive ?? true,
      });
    }
  }

  getError(controlName: SupplierFormControlName): string {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || (!ctrl.touched && !this.submitted())) {
      return '';
    }

    if (ctrl.errors['required']) {
      if (controlName === 'name') {
        return 'Please enter the supplier name.';
      }
      return 'This field is required.';
    }

    if (ctrl.errors['maxlength']) {
      switch (controlName) {
        case 'name':
          return 'Supplier name is too long (maximum 160 characters).';
        case 'address':
          return 'Address is too long (maximum 300 characters).';
        case 'phone':
          return 'Phone number is too long (maximum 30 characters).';
        case 'contactPerson':
          return 'Contact person name is too long (maximum 120 characters).';
        case 'country':
          return 'Country name is too long (maximum 80 characters).';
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
    const supplier = this.data?.supplier;

    if (this.isEditMode && supplier && supplier.isActive && !raw.isActive) {
      this.uiService
        .confirm({
          title: 'Deactivate supplier',
          message: `Deactivate ${supplier.name}? They will no longer appear in new purchase entry.`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .subscribe((confirmed) => {
          if (confirmed) {
            this.saveSupplier(raw, supplier._id);
          }
        });
      return;
    }

    this.saveSupplier(raw, supplier?._id);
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

  private saveSupplier(
    raw: ReturnType<typeof this.form.getRawValue>,
    supplierId?: string,
  ): void {
    this.saving.set(true);

    const payload: SaveSupplierPayload = {
      name: raw.name.trim(),
      address: raw.address.trim() || undefined,
      phone: raw.phone.trim() || undefined,
      contactPerson: raw.contactPerson.trim() || undefined,
      country: raw.country.trim() || undefined,
      openingBalance: this.toNumber(raw.openingBalance, true),
      note: raw.note.trim() || undefined,
      ...(this.isEditMode ? { isActive: raw.isActive } : {}),
    };

    const request$ =
      this.isEditMode && supplierId
        ? this.supplierService.updateSupplier(supplierId, payload)
        : this.supplierService.createSupplier(payload);

    request$.subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.uiService.success(
            res.message ||
              (this.isEditMode ? 'Supplier updated.' : 'Supplier created.'),
          );
          this.dialogRef.close(true);
        } else {
          this.uiService.error(
            res.message ||
              (this.isEditMode
                ? 'Could not update supplier.'
                : 'Could not create supplier.'),
          );
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(
          err?.error?.message ||
            (this.isEditMode
              ? 'Could not update supplier. Please try again.'
              : 'Could not create supplier. Please try again.'),
        );
      },
    });
  }
}
