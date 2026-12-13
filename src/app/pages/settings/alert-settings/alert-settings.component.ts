import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  AlertSetting,
  SaveAlertSettingPayload,
} from '../../../interfaces/common/setup.interface';
import { SetupService } from '../../../services/common/setup.service';
import { UiService } from '../../../services/core/ui.service';
import { ButtonComponent } from '../../../shared/ui';

@Component({
  selector: 'app-alert-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent],
  template: `
    <div class="settings-card">
      <div class="settings-card__header">
        <h2 class="settings-card__title">Alert settings</h2>
        <p class="settings-card__subtitle">
          Configure expiry warning windows and low-stock notifications.
        </p>
      </div>

      @if (loading()) {
        <p class="settings-card__loading">Loading alert settings...</p>
      } @else {
        <div class="alert-form">
          <div class="alert-section">
            <h3 class="alert-section__title">Expiry alert days</h3>
            <p class="alert-section__desc">
              Select the day thresholds before expiry to highlight lots on the dashboard and alerts list.
            </p>
            <div class="alert-days">
              @for (day of dayOptions; track day) {
                <label
                  class="alert-day-chip"
                  [class.alert-day-chip--active]="isDaySelected(day)"
                >
                  <input
                    type="checkbox"
                    [checked]="isDaySelected(day)"
                    (change)="toggleDay(day)"
                  />
                  <span>{{ day }} days</span>
                </label>
              }
            </div>
            @if (daysError()) {
              <p class="alert-error" role="alert">{{ daysError() }}</p>
            }
          </div>

          <div class="alert-section alert-switch-row">
            <div>
              <h3 class="alert-section__title">Low stock alerts</h3>
              <p class="alert-section__desc">
                Warn when product stock falls at or below its reorder level.
              </p>
            </div>
            <label class="ui-switch">
              <input
                type="checkbox"
                [checked]="lowStockEnabled()"
                (change)="lowStockEnabled.set($any($event.target).checked)"
              />
              <span class="ui-switch__track"></span>
              <span class="ui-switch__label">
                {{ lowStockEnabled() ? 'Enabled' : 'Disabled' }}
              </span>
            </label>
          </div>

          <div class="alert-actions">
            <app-button
              variant="primary"
              [loading]="saving()"
              [disabled]="saving()"
              (clicked)="save()"
            >
              Save alert settings
            </app-button>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .settings-card {
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      padding: var(--space-5);
    }

    .settings-card__header {
      margin-bottom: var(--space-4);
    }

    .settings-card__title {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .settings-card__subtitle {
      margin: var(--space-1) 0 0;
      font-size: 13px;
      color: var(--color-muted);
    }

    .settings-card__loading {
      margin: 0;
      font-size: 13px;
      color: var(--color-muted);
    }

    .alert-form {
      display: flex;
      flex-direction: column;
      gap: var(--space-5);
    }

    .alert-section {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }

    .alert-section__title {
      margin: 0;
      font-size: 14px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .alert-section__desc {
      margin: 0;
      font-size: 13px;
      color: var(--color-muted);
    }

    .alert-days {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
      margin-top: var(--space-1);
    }

    .alert-day-chip {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      min-height: 36px;
      padding: 0 var(--space-3);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      background-color: var(--color-surface);
      font-size: 13px;
      font-weight: 500;
      color: var(--color-ink);
      cursor: pointer;
      user-select: none;
    }

    .alert-day-chip--active {
      border-color: var(--color-accent);
      background-color: rgba(31, 95, 91, 0.08);
      color: var(--color-accent);
    }

    .alert-day-chip input {
      accent-color: var(--color-accent);
      cursor: pointer;
    }

    .alert-error {
      margin: 0;
      font-size: 12px;
      color: var(--color-danger);
    }

    .alert-switch-row {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-4);
      padding-top: var(--space-4);
      border-top: var(--border-width) solid var(--color-border);
    }

    .ui-switch {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      cursor: pointer;
      user-select: none;
      flex-shrink: 0;
    }

    .ui-switch input {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
    }

    .ui-switch__track {
      position: relative;
      width: 40px;
      height: 22px;
      border-radius: 999px;
      background-color: var(--color-border);
      transition: background-color 0.15s ease;
    }

    .ui-switch__track::after {
      content: '';
      position: absolute;
      top: 2px;
      left: 2px;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background-color: var(--color-surface);
      transition: transform 0.15s ease;
    }

    .ui-switch input:checked + .ui-switch__track {
      background-color: var(--color-accent);
    }

    .ui-switch input:checked + .ui-switch__track::after {
      transform: translateX(18px);
    }

    .ui-switch__label {
      font-size: 13px;
      font-weight: 500;
      color: var(--color-ink);
      min-width: 56px;
    }

    .alert-actions {
      display: flex;
      justify-content: flex-end;
    }

    @media (max-width: 767px) {
      .alert-switch-row {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertSettingsComponent implements OnInit {
  private readonly setupService = inject(SetupService);
  private readonly uiService = inject(UiService);

  readonly dayOptions = [30, 60, 90];

  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly settingId = signal<string | null>(null);
  readonly selectedDays = signal<number[]>([30, 60, 90]);
  readonly lowStockEnabled = signal(true);
  readonly daysError = signal('');

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    this.loading.set(true);
    this.setupService.getAlertSettings({ pageSize: 10 }).subscribe({
      next: (res) => {
        const list = res.data ?? [];
        const active: AlertSetting | undefined =
          list.find((item) => item.isActive) ?? list[0];
        if (active) {
          this.settingId.set(active._id);
          this.selectedDays.set(
            active.expiryAlertDays?.length ? [...active.expiryAlertDays] : [30, 60, 90],
          );
          this.lowStockEnabled.set(active.lowStockEnabled ?? true);
        }
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(
          err?.error?.message || 'Failed to load alert settings.',
        );
      },
    });
  }

  isDaySelected(day: number): boolean {
    return this.selectedDays().includes(day);
  }

  toggleDay(day: number): void {
    const current = this.selectedDays();
    const next = current.includes(day)
      ? current.filter((d) => d !== day)
      : [...current, day].sort((a, b) => a - b);
    this.selectedDays.set(next);
    if (next.length > 0) {
      this.daysError.set('');
    }
  }

  save(): void {
    const days = this.selectedDays();
    if (days.length === 0) {
      this.daysError.set('Select at least one expiry alert threshold.');
      return;
    }

    const payload: SaveAlertSettingPayload = {
      expiryAlertDays: days,
      lowStockEnabled: this.lowStockEnabled(),
    };

    this.saving.set(true);
    const id = this.settingId();
    const request$ = id
      ? this.setupService.updateAlertSetting(id, payload)
      : this.setupService.addAlertSetting(payload);

    request$.subscribe({
      next: (res) => {
        if (res.data?._id) {
          this.settingId.set(res.data._id);
        }
        this.saving.set(false);
        this.uiService.success('Alert settings saved.');
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(
          err?.error?.message || 'Failed to save alert settings.',
        );
      },
    });
  }
}
