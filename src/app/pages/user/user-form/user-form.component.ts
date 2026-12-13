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
import { UserRole } from '../../../interfaces/common/auth.interface';
import { UserItem } from '../../../interfaces/common/user.interface';
import { UserService } from '../../../services/common/user.service';
import { UiService } from '../../../services/core/ui.service';
import {
  ButtonComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

export interface UserFormDialogData {
  user?: UserItem;
}

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    ButtonComponent,
    InputComponent,
    SelectComponent,
  ],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly userService = inject(UserService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<UserFormComponent, boolean>,
  );
  readonly data = inject<UserFormDialogData | null>(MAT_DIALOG_DATA, {
    optional: true,
  });

  readonly saving = signal(false);
  readonly submitted = signal(false);

  readonly isEditMode = Boolean(this.data?.user?._id);

  readonly roleOptions: SelectOption<UserRole>[] = [
    { label: 'Owner', value: 'owner' },
    { label: 'Manager', value: 'manager' },
    { label: 'Staff', value: 'staff' },
  ];

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    role: ['staff' as UserRole, [Validators.required]],
    password: [''],
    isActive: [true],
    mustChangePassword: [true],
  });

  ngOnInit(): void {
    const user = this.data?.user;
    if (user) {
      this.form.patchValue({
        name: user.name ?? '',
        email: user.email ?? '',
        phone: user.phone ?? '',
        role: user.role ?? 'staff',
        isActive: user.isActive ?? true,
        mustChangePassword: user.mustChangePassword ?? false,
      });
      this.form.controls.email.disable();
    } else {
      this.form.controls.password.setValidators([
        Validators.required,
        Validators.minLength(6),
      ]);
      this.form.controls.password.updateValueAndValidity();
    }
  }

  getError(controlName: 'name' | 'email' | 'phone' | 'role' | 'password'): string {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || (!ctrl.touched && !this.submitted())) {
      return '';
    }
    if (ctrl.errors['required']) {
      switch (controlName) {
        case 'name':
          return 'Please enter the user name.';
        case 'email':
          return 'Please enter an email address.';
        case 'role':
          return 'Please select a role.';
        case 'password':
          return 'Please enter an initial password.';
        default:
          return 'This field is required.';
      }
    }
    if (ctrl.errors['email']) {
      return 'Please enter a valid email address.';
    }
    if (ctrl.errors['minlength']) {
      return 'Password must be at least 6 characters.';
    }
    if (ctrl.errors['maxlength']) {
      return 'Name is too long (maximum 120 characters).';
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
    const user = this.data?.user;

    if (this.isEditMode && user && user.isActive && !raw.isActive) {
      this.uiService
        .confirm({
          title: 'Deactivate user',
          message: `Deactivate ${user.name}? They will no longer be able to sign in.`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .subscribe((confirmed) => {
          if (confirmed) {
            this.saveUser(raw, user._id);
          }
        });
      return;
    }

    this.saveUser(raw, user?._id);
  }

  private saveUser(
    raw: ReturnType<typeof this.form.getRawValue>,
    userId?: string,
  ): void {
    this.saving.set(true);

    if (this.isEditMode && userId) {
      this.userService
        .updateUser(userId, {
          name: raw.name.trim(),
          phone: raw.phone.trim(),
          role: raw.role,
          isActive: raw.isActive,
        })
        .subscribe({
          next: (res) => {
            this.saving.set(false);
            if (res.success) {
              this.uiService.success(res.message || 'User updated.');
              this.dialogRef.close(true);
            } else {
              this.uiService.error(res.message || 'Could not update user.');
            }
          },
          error: (err) => {
            this.saving.set(false);
            this.uiService.error(
              err?.error?.message || 'Could not update user. Please try again.',
            );
          },
        });
      return;
    }

    this.userService
      .createUser({
        name: raw.name.trim(),
        email: raw.email.trim().toLowerCase(),
        phone: raw.phone.trim() || undefined,
        role: raw.role,
        password: raw.password,
        mustChangePassword: raw.mustChangePassword,
      })
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success) {
            this.uiService.success(res.message || 'User created.');
            this.dialogRef.close(true);
          } else {
            this.uiService.error(res.message || 'Could not create user.');
          }
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not create user. Please try again.',
          );
        },
      });
  }

  cancel(): void {
    this.dialogRef.close(false);
  }
}
