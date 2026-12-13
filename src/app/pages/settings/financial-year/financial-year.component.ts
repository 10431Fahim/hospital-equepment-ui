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
  CheckCircle2,
  LucideAngularModule,
  Pencil,
  Plus,
  Power,
  PowerOff,
  Star,
} from 'lucide-angular';
import {
  FinancialYear,
  SaveFinancialYearPayload,
} from '../../../interfaces/common/setup.interface';
import { SetupService } from '../../../services/common/setup.service';
import { UiService } from '../../../services/core/ui.service';
import {
  BadgeComponent,
  ButtonComponent,
  DataTableColumn,
  DataTableComponent,
  DateInputComponent,
  InputComponent,
} from '../../../shared/ui';

@Component({
  selector: 'app-financial-year',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    ButtonComponent,
    InputComponent,
    DateInputComponent,
    DataTableComponent,
    BadgeComponent,
  ],
  template: `
    <div class="settings-section">
      <div class="settings-section__bar">
        <div>
          <h2 class="settings-section__title">Financial years</h2>
          <p class="settings-section__subtitle">
            Define accounting periods and mark the active financial year for document numbering.
          </p>
        </div>
        @if (!formOpen()) {
          <app-button variant="primary" (clicked)="openCreate()">
            <lucide-icon [img]="PlusIcon" [size]="16" />
            Add financial year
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
            {{ editingId() ? 'Edit financial year' : 'New financial year' }}
          </h3>

          <div class="inline-form-card__grid">
            <app-input
              label="Name"
              placeholder="e.g. FY 2026-27"
              [required]="true"
              [error]="getError('name')"
              formControlName="name"
            />
            <app-date-input
              label="Start date"
              [required]="true"
              [error]="getError('start')"
              formControlName="start"
            />
            <app-date-input
              label="End date"
              [required]="true"
              [error]="getError('end') || dateRangeError()"
              formControlName="end"
            />
          </div>

          <label class="inline-form-card__checkbox">
            <input type="checkbox" formControlName="isCurrent" />
            <span>Set as current financial year</span>
          </label>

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
        emptyTitle="No financial years"
        emptyMessage="Add a financial year to organize document numbering and reports."
      />

      <ng-template #currentTpl let-row>
        @if (row.isCurrent) {
          <app-badge tone="accent">Current</app-badge>
        } @else {
          <span class="muted-dash">—</span>
        }
      </ng-template>

      <ng-template #statusTpl let-row>
        <app-badge [tone]="row.isActive ? 'positive' : 'neutral'">
          {{ row.isActive ? 'Active' : 'Inactive' }}
        </app-badge>
      </ng-template>

      <ng-template #actionsTpl let-row>
        <div class="row-actions">
          @if (!row.isCurrent && row.isActive) {
            <button
              type="button"
              class="icon-btn icon-btn--accent"
              title="Set as current"
              (click)="setAsCurrent(row)"
            >
              <lucide-icon [img]="StarIcon" [size]="14" />
              <span>Set as current</span>
            </button>
          }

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

    .inline-form-card__checkbox {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      font-size: 13px;
      color: var(--color-ink);
      cursor: pointer;
    }

    .inline-form-card__checkbox input {
      accent-color: var(--color-accent);
    }

    .inline-form-card__actions {
      display: flex;
      justify-content: flex-end;
      gap: var(--space-2);
    }

    .muted-dash {
      color: var(--color-muted);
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

    .icon-btn--accent {
      color: var(--color-accent);
      border-color: rgba(31, 95, 91, 0.35);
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
export class FinancialYearComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly setupService = inject(SetupService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly StarIcon = Star;
  readonly PowerIcon = Power;
  readonly PowerOffIcon = PowerOff;
  readonly CheckIcon = CheckCircle2;

  @ViewChild('currentTpl', { static: true })
  currentTpl!: NonNullable<DataTableColumn<FinancialYear>['cellTemplate']>;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<FinancialYear>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<FinancialYear>['cellTemplate']>;

  readonly rows = signal<FinancialYear[]>([]);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly formOpen = signal(false);
  readonly editingId = signal<string | null>(null);
  readonly dateRangeError = signal('');

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    start: ['', [Validators.required]],
    end: ['', [Validators.required]],
    isCurrent: [false],
  });

  columns: DataTableColumn<FinancialYear>[] = [];

  ngOnInit(): void {
    this.columns = [
      { key: 'name', label: 'Financial year' },
      { key: 'start', label: 'Start date', type: 'date' },
      { key: 'end', label: 'End date', type: 'date' },
      {
        key: 'isCurrent',
        label: 'Current',
        cellTemplate: this.currentTpl,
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

  loadRows(): void {
    this.loading.set(true);
    this.setupService.getFinancialYears({ pageSize: 100 }).subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(
          err?.error?.message || 'Failed to load financial years.',
        );
      },
    });
  }

  openCreate(): void {
    this.editingId.set(null);
    this.dateRangeError.set('');
    this.form.reset({
      name: '',
      start: '',
      end: '',
      isCurrent: false,
    });
    this.formOpen.set(true);
  }

  openEdit(row: FinancialYear): void {
    this.editingId.set(row._id);
    this.dateRangeError.set('');
    this.form.reset({
      name: row.name,
      start: this.toDateInput(row.start),
      end: this.toDateInput(row.end),
      isCurrent: Boolean(row.isCurrent),
    });
    this.formOpen.set(true);
  }

  closeForm(): void {
    this.formOpen.set(false);
    this.editingId.set(null);
    this.dateRangeError.set('');
  }

  getError(controlName: 'name' | 'start' | 'end'): string {
    const control = this.form.controls[controlName];
    if (!control.touched && !control.dirty) {
      return '';
    }
    if (control.hasError('required')) {
      return 'This field is required.';
    }
    return '';
  }

  onSubmit(): void {
    this.dateRangeError.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    if (new Date(raw.start) >= new Date(raw.end)) {
      this.dateRangeError.set('End date must be after start date.');
      return;
    }

    const payload: SaveFinancialYearPayload = {
      name: raw.name.trim(),
      start: raw.start,
      end: raw.end,
      isCurrent: raw.isCurrent,
    };

    this.saving.set(true);
    const id = this.editingId();
    const request$ = id
      ? this.setupService.updateFinancialYear(id, payload)
      : this.setupService.addFinancialYear(payload);

    request$.subscribe({
      next: () => {
        this.saving.set(false);
        this.closeForm();
        this.uiService.success(
          id ? 'Financial year updated.' : 'Financial year created.',
        );
        this.loadRows();
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(
          err?.error?.message || 'Failed to save financial year.',
        );
      },
    });
  }

  setAsCurrent(row: FinancialYear): void {
    this.setupService
      .updateFinancialYear(row._id, { isCurrent: true })
      .subscribe({
        next: () => {
          this.uiService.success(`${row.name} set as current financial year.`);
          this.loadRows();
        },
        error: (err) => {
          this.uiService.error(
            err?.error?.message || 'Failed to update current financial year.',
          );
        },
      });
  }

  toggleActive(row: FinancialYear): void {
    const nextActive = !row.isActive;
    const actionLabel = nextActive ? 'Activate' : 'Deactivate';
    this.uiService
      .confirm({
        title: `${actionLabel} financial year`,
        message: `${actionLabel} "${row.name}"?`,
        confirmLabel: actionLabel,
        tone: nextActive ? 'primary' : 'danger',
      })
      .subscribe((confirmed) => {
        if (!confirmed) {
          return;
        }
        this.setupService
          .setFinancialYearActive(row._id, nextActive)
          .subscribe({
            next: () => {
              this.uiService.success(
                `Financial year ${nextActive ? 'activated' : 'deactivated'}.`,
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

  private toDateInput(value: string): string {
    if (!value) {
      return '';
    }
    return value.slice(0, 10);
  }
}
