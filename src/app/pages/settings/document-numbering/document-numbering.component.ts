import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  LucideAngularModule,
  Pencil,
  Plus,
  Power,
  PowerOff,
} from 'lucide-angular';
import {
  DocumentNumber,
  DocumentType,
} from '../../../interfaces/common/setup.interface';
import { SetupService } from '../../../services/common/setup.service';
import { UiService } from '../../../services/core/ui.service';
import {
  BadgeComponent,
  ButtonComponent,
  DataTableColumn,
  DataTableComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  'purchase-order': 'Purchase Order',
  'purchase-receipt': 'Purchase Receipt',
  case: 'Sales Case',
  invoice: 'Invoice',
  challan: 'Delivery Challan',
  quotation: 'Quotation',
  receipt: 'Payment Receipt',
  voucher: 'Voucher',
};

const DOCUMENT_TYPE_OPTIONS: SelectOption<DocumentType>[] = (
  Object.keys(DOCUMENT_TYPE_LABELS) as DocumentType[]
).map((key) => ({
  label: DOCUMENT_TYPE_LABELS[key],
  value: key,
}));

@Component({
  selector: 'app-document-numbering',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DataTableComponent,
    BadgeComponent,
  ],
  template: `
    <div class="settings-section">
      <div class="settings-section__bar">
        <div>
          <h2 class="settings-section__title">Document numbering</h2>
          <p class="settings-section__subtitle">
            Configure prefixes and zero-padding for generated document numbers.
          </p>
        </div>
        @if (!formOpen() && availableDocTypes().length > 0) {
          <app-button variant="primary" (clicked)="openCreate()">
            <lucide-icon [img]="PlusIcon" [size]="16" />
            Add numbering rule
          </app-button>
        }
      </div>

      @if (formOpen()) {
        <form
          [formGroup]="form"
          (ngSubmit)="onSubmit()"
          class="inline-form-card"
          novalidate
        >
          <h3 class="inline-form-card__title">
            {{ editingId() ? 'Edit numbering rule' : 'New numbering rule' }}
          </h3>

          <div class="inline-form-card__grid">
            <app-select
              label="Document type"
              placeholder="Select document type"
              [required]="true"
              [disabled]="!!editingId()"
              [options]="editingId() ? allDocTypeOptions : availableDocTypes()"
              [error]="getError('docType')"
              formControlName="docType"
            />
            <app-input
              label="Prefix"
              placeholder="e.g. INV-"
              [required]="true"
              [error]="getError('prefix')"
              formControlName="prefix"
            />
            <app-input
              label="Padding (digits)"
              type="number"
              [min]="1"
              [max]="12"
              [required]="true"
              [error]="getError('padding')"
              formControlName="padding"
            />
          </div>

          <div class="preview-line">
            <span class="preview-line__label">Next number preview:</span>
            <code class="preview-line__code">{{ livePreview() }}</code>
          </div>

          <div class="inline-form-card__actions">
            <app-button
              type="button"
              variant="secondary"
              [disabled]="saving()"
              (clicked)="closeForm()"
            >
              Cancel
            </app-button>
            <app-button
              type="submit"
              variant="primary"
              [loading]="saving()"
              [disabled]="saving()"
            >
              {{ editingId() ? 'Update' : 'Create' }}
            </app-button>
          </div>
        </form>
      }

      <app-data-table
        [columns]="columns"
        [rows]="rows()"
        [loading]="loading()"
        emptyTitle="No numbering rules"
        emptyMessage="Add document numbering rules to configure prefixes and padding."
      />

      <ng-template #docTypeTpl let-row>
        <span class="doc-type-name">{{ docTypeLabel(row.docType) }}</span>
      </ng-template>

      <ng-template #previewTpl let-row>
        <code class="preview-code">{{ formatPreview(row.prefix, row.padding, currentCounter(row)) }}</code>
      </ng-template>

      <ng-template #statusTpl let-row>
        <app-badge [tone]="row.isActive ? 'positive' : 'neutral'">
          {{ row.isActive ? 'Active' : 'Inactive' }}
        </app-badge>
      </ng-template>

      <ng-template #actionsTpl let-row>
        <div class="row-actions">
          <button
            type="button"
            class="icon-btn"
            title="Edit"
            (click)="openEdit(row)"
          >
            <lucide-icon [img]="PencilIcon" [size]="14" />
            <span>Edit</span>
          </button>

          <button
            type="button"
            class="icon-btn"
            [class.icon-btn--danger]="row.isActive"
            [title]="row.isActive ? 'Deactivate' : 'Activate'"
            (click)="toggleActive(row)"
          >
            <lucide-icon [img]="row.isActive ? PowerOffIcon : PowerIcon" [size]="14" />
            <span>{{ row.isActive ? 'Deactivate' : 'Activate' }}</span>
          </button>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .settings-section {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }

    .settings-section__bar {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--space-3);
      flex-wrap: wrap;
    }

    .settings-section__title {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .settings-section__subtitle {
      margin: var(--space-1) 0 0;
      font-size: 13px;
      color: var(--color-muted);
    }

    .inline-form-card {
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      padding: var(--space-4);
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }

    .inline-form-card__title {
      margin: 0;
      font-size: 14px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .inline-form-card__grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: var(--space-3);
    }

    .preview-line {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      font-size: 13px;
    }

    .preview-line__label {
      color: var(--color-muted);
    }

    .preview-line__code,
    .preview-code {
      padding: 2px var(--space-2);
      border-radius: var(--radius);
      background-color: var(--color-page);
      border: var(--border-width) solid var(--color-border);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      color: var(--color-ink);
    }

    .doc-type-name {
      font-weight: 500;
    }

    .inline-form-card__actions {
      display: flex;
      justify-content: flex-end;
      gap: var(--space-2);
    }

    .row-actions {
      display: inline-flex;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: var(--space-1);
    }

    .icon-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-height: 28px;
      padding: 2px var(--space-2);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      background-color: var(--color-surface);
      color: var(--color-ink);
      font-family: var(--font-family-base);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
    }

    .icon-btn:hover {
      background-color: var(--color-row-hover);
    }

    .icon-btn--danger {
      color: var(--color-danger);
    }

    @media (max-width: 767px) {
      .inline-form-card__grid {
        grid-template-columns: 1fr;
      }

      .row-actions {
        justify-content: flex-start;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentNumberingComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly setupService = inject(SetupService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly PowerIcon = Power;
  readonly PowerOffIcon = PowerOff;

  readonly allDocTypeOptions = DOCUMENT_TYPE_OPTIONS;

  @ViewChild('docTypeTpl', { static: true })
  docTypeTpl!: NonNullable<DataTableColumn<DocumentNumber>['cellTemplate']>;

  @ViewChild('previewTpl', { static: true })
  previewTpl!: NonNullable<DataTableColumn<DocumentNumber>['cellTemplate']>;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<DocumentNumber>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<DocumentNumber>['cellTemplate']>;

  readonly rows = signal<DocumentNumber[]>([]);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly formOpen = signal(false);
  readonly editingId = signal<string | null>(null);
  private editingCounter = 0;

  readonly form = this.fb.nonNullable.group({
    docType: ['' as DocumentType | '', [Validators.required]],
    prefix: ['', [Validators.required]],
    padding: [4, [Validators.required, Validators.min(1), Validators.max(12)]],
  });

  columns: DataTableColumn<DocumentNumber>[] = [];

  ngOnInit(): void {
    this.columns = [
      {
        key: 'docType',
        label: 'Document type',
        cellTemplate: this.docTypeTpl,
      },
      { key: 'prefix', label: 'Prefix' },
      { key: 'padding', label: 'Padding', type: 'number', align: 'right' },
      {
        key: 'preview',
        label: 'Next number preview',
        cellTemplate: this.previewTpl,
      },
      {
        key: 'isActive',
        label: 'Status',
        cellTemplate: this.statusTpl,
      },
      {
        key: 'actions',
        label: 'Actions',
        align: 'right',
        cellTemplate: this.actionsTpl,
      },
    ];
    this.loadRows();
  }

  availableDocTypes(): SelectOption<DocumentType>[] {
    const used = new Set(this.rows().map((r) => r.docType));
    return DOCUMENT_TYPE_OPTIONS.filter((opt) => !used.has(opt.value));
  }

  docTypeLabel(docType: DocumentType): string {
    return DOCUMENT_TYPE_LABELS[docType] ?? docType;
  }

  currentCounter(row: DocumentNumber): number {
    const values = Object.values(row.counters ?? {});
    if (values.length === 0) {
      return 0;
    }
    return Math.max(...values.map((v) => Number(v) || 0));
  }

  formatPreview(prefix: string, padding: number, lastCounter = 0): string {
    const safePrefix = (prefix || '').trim().toUpperCase();
    const safePad = Math.min(12, Math.max(1, Number(padding) || 4));
    const next = String(lastCounter + 1).padStart(safePad, '0');
    return `${safePrefix}${next}`;
  }

  livePreview(): string {
    const raw = this.form.getRawValue();
    return this.formatPreview(raw.prefix, raw.padding, this.editingCounter);
  }

  loadRows(): void {
    this.loading.set(true);
    this.setupService.getDocumentNumbers({ pageSize: 100 }).subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(
          err?.error?.message || 'Failed to load document numbering.',
        );
      },
    });
  }

  openCreate(): void {
    const first = this.availableDocTypes()[0]?.value ?? '';
    this.editingId.set(null);
    this.editingCounter = 0;
    this.form.reset({
      docType: first,
      prefix: '',
      padding: 4,
    });
    this.formOpen.set(true);
  }

  openEdit(row: DocumentNumber): void {
    this.editingId.set(row._id);
    this.editingCounter = this.currentCounter(row);
    this.form.reset({
      docType: row.docType,
      prefix: row.prefix,
      padding: row.padding,
    });
    this.formOpen.set(true);
  }

  closeForm(): void {
    this.formOpen.set(false);
    this.editingId.set(null);
    this.editingCounter = 0;
  }

  getError(controlName: 'docType' | 'prefix' | 'padding'): string {
    const control = this.form.controls[controlName];
    if (!control.touched && !control.dirty) {
      return '';
    }
    if (control.hasError('required')) {
      return 'This field is required.';
    }
    if (control.hasError('min') || control.hasError('max')) {
      return 'Must be between 1 and 12.';
    }
    return '';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const id = this.editingId();
    this.saving.set(true);

    const request$ = id
      ? this.setupService.updateDocumentNumber(id, {
          prefix: raw.prefix.trim().toUpperCase(),
          padding: Number(raw.padding),
        })
      : this.setupService.addDocumentNumber({
          docType: raw.docType as DocumentType,
          prefix: raw.prefix.trim().toUpperCase(),
          padding: Number(raw.padding),
        });

    request$.subscribe({
      next: () => {
        this.saving.set(false);
        this.closeForm();
        this.uiService.success(
          id ? 'Numbering rule updated.' : 'Numbering rule created.',
        );
        this.loadRows();
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(
          err?.error?.message || 'Failed to save numbering rule.',
        );
      },
    });
  }

  toggleActive(row: DocumentNumber): void {
    const nextActive = !row.isActive;
    const actionLabel = nextActive ? 'Activate' : 'Deactivate';
    this.uiService
      .confirm({
        title: `${actionLabel} numbering rule`,
        message: `${actionLabel} numbering for ${this.docTypeLabel(row.docType)}?`,
        confirmLabel: actionLabel,
        tone: nextActive ? 'primary' : 'danger',
      })
      .subscribe((confirmed) => {
        if (!confirmed) {
          return;
        }
        this.setupService
          .setDocumentNumberActive(row._id, nextActive)
          .subscribe({
            next: () => {
              this.uiService.success(
                `Numbering rule ${nextActive ? 'activated' : 'deactivated'}.`,
              );
              this.loadRows();
            },
            error: (err) => {
              this.uiService.error(
                err?.error?.message || 'Failed to update status.',
              );
            },
          });
      });
  }
}
