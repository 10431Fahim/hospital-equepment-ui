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
import { AttachmentItem } from '../../../interfaces/common/attachment.interface';
import {
  CompanyProfile,
  SaveCompanyProfilePayload,
} from '../../../interfaces/common/setup.interface';
import { SetupService } from '../../../services/common/setup.service';
import { UiService } from '../../../services/core/ui.service';
import {
  ButtonComponent,
  FileUploadComponent,
  InputComponent,
} from '../../../shared/ui';

@Component({
  selector: 'app-company-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputComponent,
    ButtonComponent,
    FileUploadComponent,
  ],
  templateUrl: './company-profile.component.html',
  styleUrl: './company-profile.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyProfileComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly setupService = inject(SetupService);
  private readonly uiService = inject(UiService);

  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly profileId = signal<string | null>(null);
  readonly logoUrl = signal('');
  readonly logoAttachments = signal<AttachmentItem[]>([]);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    phone: [''],
    email: ['', [Validators.email]],
    address: [''],
    billFooter: [''],
  });

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.loading.set(true);
    this.setupService.getCompanyProfiles({ pageSize: 10 }).subscribe({
      next: (res) => {
        const list = res.data ?? [];
        const active: CompanyProfile | undefined =
          list.find((item) => item.isActive) ?? list[0];
        if (active) {
          this.profileId.set(active._id);
          this.setLogoFromUrl(active.logoUrl ?? '');
          this.form.patchValue({
            name: active.name ?? '',
            phone: active.phone ?? '',
            email: active.email ?? '',
            address: active.address ?? '',
            billFooter: active.billFooter ?? '',
          });
        }
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(
          err?.error?.message || 'Failed to load company profile.',
        );
      },
    });
  }

  getError(controlName: keyof typeof this.form.controls): string {
    const control = this.form.controls[controlName];
    if (!control.touched && !control.dirty) {
      return '';
    }
    if (control.hasError('required')) {
      return 'This field is required.';
    }
    if (control.hasError('email')) {
      return 'Enter a valid email address.';
    }
    return '';
  }

  onLogoChange(attachments: AttachmentItem[]): void {
    const first = attachments[0];
    this.logoUrl.set(first?.url ?? '');
    this.logoAttachments.set(attachments);
  }

  private setLogoFromUrl(url: string): void {
    const trimmed = url.trim();
    this.logoUrl.set(trimmed);
    this.logoAttachments.set(
      trimmed
        ? [
            {
              originalName: 'Company logo',
              url: trimmed,
              mimeType: 'image/png',
              size: 0,
            },
          ]
        : [],
    );
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const payload: SaveCompanyProfilePayload = {
      name: raw.name.trim(),
      logoUrl: this.logoUrl(),
      phone: raw.phone.trim(),
      address: raw.address.trim(),
      billFooter: raw.billFooter.trim(),
    };
    const trimmedEmail = raw.email.trim();
    if (trimmedEmail) {
      payload.email = trimmedEmail;
    }

    this.saving.set(true);
    const id = this.profileId();
    const request$ = id
      ? this.setupService.updateCompanyProfile(id, payload)
      : this.setupService.addCompanyProfile(payload);

    request$.subscribe({
      next: (res) => {
        if (res.data?._id) {
          this.profileId.set(res.data._id);
        }
        this.saving.set(false);
        this.uiService.success('Company profile saved.');
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(
          err?.error?.message || 'Failed to save company profile.',
        );
      },
    });
  }
}
