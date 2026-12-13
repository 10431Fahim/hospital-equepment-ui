import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
} from '@angular/core';
import { Subject, debounceTime, takeUntil } from 'rxjs';
import { SavedFilterState } from '../../../interfaces/common/platform-tools.interface';
import { ButtonComponent } from '../button/button.component';
import { DateInputComponent } from '../date-input/date-input.component';
import { InputComponent } from '../input/input.component';
import { SavedFiltersComponent } from '../saved-filters/saved-filters.component';
import { SelectComponent, SelectOption } from '../select/select.component';

export interface FilterSelectConfig {
  key: string;
  label?: string;
  placeholder?: string;
  options: SelectOption<string>[];
  value?: string;
}

export interface DateRangePreset {
  id: string;
  label: string;
  from?: string;
  to?: string;
}

export interface FilterRowState {
  search: string;
  fromDate: string;
  toDate: string;
  selectValues: Record<string, string>;
  presetId?: string;
}

@Component({
  selector: 'app-filter-row',
  standalone: true,
  imports: [
    CommonModule,
    InputComponent,
    SelectComponent,
    DateInputComponent,
    ButtonComponent,
    SavedFiltersComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ui-filter-row">
      <div class="ui-filter-row__fields">
        @if (showSearch) {
          <div class="ui-filter-row__search">
            <app-input
              [label]="searchLabel"
              type="search"
              [placeholder]="searchPlaceholder"
              [value]="search"
              (valueChange)="onSearchChange($event)"
            />
          </div>
        }

        @if (showDateRange) {
          <div class="ui-filter-row__date">
            <app-date-input
              label="From"
              [value]="fromDate"
              (valueChange)="onFromDateChange($event)"
            />
          </div>
          <div class="ui-filter-row__date">
            <app-date-input
              label="To"
              [value]="toDate"
              (valueChange)="onToDateChange($event)"
            />
          </div>
        }

        @for (sel of selects; track sel.key) {
          <div class="ui-filter-row__select">
            <app-select
              [label]="sel.label ?? ''"
              [placeholder]="sel.placeholder ?? 'All'"
              [options]="sel.options"
              [value]="selectValues[sel.key] ?? sel.value ?? ''"
              (valueChange)="onSelectChange(sel.key, $event)"
            />
          </div>
        }

        <ng-content />
      </div>

      @if (effectivePresets.length > 0 || showSavedFilters || hasActiveFilters) {
        <div class="ui-filter-row__meta">
          <div class="ui-filter-row__meta-left">
            @if (effectivePresets.length > 0) {
              <div class="ui-filter-row__presets" role="group" aria-label="Date range presets">
                @for (preset of effectivePresets; track preset.id) {
                  <button
                    type="button"
                    class="ui-filter-row__preset-btn"
                    [class.ui-filter-row__preset-btn--active]="activePresetId === preset.id"
                    (click)="onPresetClick(preset)"
                  >
                    {{ preset.label }}
                  </button>
                }
              </div>
            }

            @if (showSavedFilters) {
              <app-saved-filters
                [module]="savedFilterModule"
                [currentState]="currentSavedState"
                [hasActiveFilters]="hasActiveFilters"
                (applyFilter)="onApplySavedFilter($event)"
              />
            }
          </div>

          @if (hasActiveFilters) {
            <app-button variant="secondary" size="sm" (clicked)="onReset()">
              Clear filters
            </app-button>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .ui-filter-row {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
      padding: var(--space-3);
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      margin-bottom: var(--space-4);
    }

    .ui-filter-row__fields {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      gap: var(--space-3);
    }

    .ui-filter-row__search {
      flex: 1 1 220px;
      min-width: 180px;
    }

    .ui-filter-row__date {
      flex: 0 1 160px;
      min-width: 140px;
    }

    .ui-filter-row__select {
      flex: 0 1 180px;
      min-width: 150px;
    }

    .ui-filter-row__meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-2);
    }

    .ui-filter-row__meta-left {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-2);
    }

    .ui-filter-row__presets {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-1);
    }

    .ui-filter-row__preset-btn {
      padding: 4px var(--space-2);
      background-color: var(--color-page);
      color: var(--color-muted);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      font-family: var(--font-family-base);
      font-size: 12px;
      cursor: pointer;
      transition: border-color 0.12s ease, color 0.12s ease;
    }

    .ui-filter-row__preset-btn:hover {
      color: var(--color-ink);
    }

    .ui-filter-row__preset-btn--active {
      color: var(--color-accent);
      border-color: var(--color-accent);
      background-color: rgba(31, 95, 91, 0.08);
    }

    @media (max-width: 767px) {
      .ui-filter-row__search,
      .ui-filter-row__date,
      .ui-filter-row__select {
        flex: 1 1 100%;
        min-width: 0;
      }

      .ui-filter-row__preset-btn {
        min-height: 36px;
        padding: var(--space-1) var(--space-3);
      }
    }
  `],
})
export class FilterRowComponent implements OnDestroy {
  @Input() showSearch = true;
  @Input() searchLabel = 'Search';
  @Input() searchPlaceholder = 'Search...';
  @Input() search = '';
  @Input() debounceMs = 250;

  @Input() showDateRange = false;
  @Input() fromDate = '';
  @Input() toDate = '';

  @Input() selects: FilterSelectConfig[] = [];
  @Input() selectValues: Record<string, string> = {};
  @Input() presets: DateRangePreset[] = [];
  @Input() activePresetId = '';
  @Input() savedFilterModule = '';
  @Input() showSavedFilters = true;

  @Output() filterChange = new EventEmitter<FilterRowState>();
  @Output() presetSelected = new EventEmitter<DateRangePreset>();
  @Output() resetFilters = new EventEmitter<void>();

  @Input() hasExtraActiveFilters = false;

  private readonly search$ = new Subject<string>();
  private readonly destroy$ = new Subject<void>();
  private readonly builtInPresets: DateRangePreset[] = FilterRowComponent.buildDefaultPresets();

  constructor() {
    this.search$
      .pipe(debounceTime(this.debounceMs), takeUntil(this.destroy$))
      .subscribe((val) => {
        this.search = val;
        this.emitState();
      });
  }

  get effectivePresets(): DateRangePreset[] {
    if (this.presets.length > 0) {
      return this.presets;
    }
    return this.showDateRange ? this.builtInPresets : [];
  }

  get currentSavedState(): SavedFilterState {
    return {
      search: this.search,
      fromDate: this.fromDate,
      toDate: this.toDate,
      selectValues: { ...this.selectValues },
      presetId: this.activePresetId || undefined,
    };
  }

  get hasActiveFilters(): boolean {
    if (
      this.hasExtraActiveFilters ||
      this.search.trim() ||
      this.fromDate ||
      this.toDate ||
      this.activePresetId
    ) {
      return true;
    }
    return Object.values(this.selectValues).some((v) => Boolean(v));
  }

  onApplySavedFilter(state: SavedFilterState): void {
    this.search = state.search ?? '';
    this.fromDate = state.fromDate ?? '';
    this.toDate = state.toDate ?? '';
    this.selectValues = state.selectValues ? { ...state.selectValues } : {};
    this.activePresetId = state.presetId ?? '';
    this.emitState();
  }

  private static formatIsoDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private static buildDefaultPresets(): DateRangePreset[] {
    const today = new Date();
    const todayIso = FilterRowComponent.formatIsoDate(today);

    const last7 = new Date(today);
    last7.setDate(today.getDate() - 6);

    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const prevMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const prevMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);

    return [
      { id: 'today', label: 'Today', from: todayIso, to: todayIso },
      {
        id: 'last-7-days',
        label: 'Last 7 days',
        from: FilterRowComponent.formatIsoDate(last7),
        to: todayIso,
      },
      {
        id: 'this-month',
        label: 'This month',
        from: FilterRowComponent.formatIsoDate(monthStart),
        to: todayIso,
      },
      {
        id: 'last-month',
        label: 'Last month',
        from: FilterRowComponent.formatIsoDate(prevMonthStart),
        to: FilterRowComponent.formatIsoDate(prevMonthEnd),
      },
    ];
  }

  onSearchChange(value: string): void {
    this.search = value;
    this.search$.next(value);
  }

  onFromDateChange(value: string): void {
    this.fromDate = value;
    this.activePresetId = '';
    this.emitState();
  }

  onToDateChange(value: string): void {
    this.toDate = value;
    this.activePresetId = '';
    this.emitState();
  }

  onSelectChange(key: string, value: string): void {
    this.selectValues = {
      ...this.selectValues,
      [key]: value,
    };
    this.emitState();
  }

  onPresetClick(preset: DateRangePreset): void {
    this.activePresetId = preset.id;
    if (preset.from !== undefined) {
      this.fromDate = preset.from;
    }
    if (preset.to !== undefined) {
      this.toDate = preset.to;
    }
    this.presetSelected.emit(preset);
    this.emitState();
  }

  onReset(): void {
    this.search = '';
    this.fromDate = '';
    this.toDate = '';
    this.activePresetId = '';
    this.selectValues = {};
    this.resetFilters.emit();
    this.emitState();
  }

  private emitState(): void {
    this.filterChange.emit({
      search: this.search,
      fromDate: this.fromDate,
      toDate: this.toDate,
      selectValues: { ...this.selectValues },
      presetId: this.activePresetId || undefined,
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
