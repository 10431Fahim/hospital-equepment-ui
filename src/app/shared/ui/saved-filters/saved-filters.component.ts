import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { Bookmark, ChevronDown, LucideAngularModule, Trash2 } from 'lucide-angular';
import {
  SavedFilter,
  SavedFilterState,
} from '../../../interfaces/common/platform-tools.interface';
import { PlatformToolsService } from '../../../services/common/platform-tools.service';
import { UiService } from '../../../services/core/ui.service';

@Component({
  selector: 'app-saved-filters',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="saved-filters">
      <div class="saved-filters__picker">
        <button
          type="button"
          class="saved-filters__btn"
          [attr.aria-expanded]="pickerOpen()"
          (click)="togglePicker($event)"
        >
          <lucide-icon [img]="bookmarkIcon" [size]="13" [strokeWidth]="1.75" />
          <span>Saved filters</span>
          @if (filters().length > 0) {
            <span class="saved-filters__count">{{ filters().length }}</span>
          }
          <lucide-icon [img]="chevronIcon" [size]="13" [strokeWidth]="1.75" />
        </button>

        @if (pickerOpen()) {
          <div class="saved-filters__menu" role="menu" aria-label="Saved filters">
            @if (loading()) {
              <div class="saved-filters__empty">Loading...</div>
            } @else if (filters().length === 0) {
              <div class="saved-filters__empty">No saved filters yet.</div>
            } @else {
              @for (item of filters(); track item._id) {
                <div class="saved-filters__row">
                  <button
                    type="button"
                    class="saved-filters__apply"
                    role="menuitem"
                    (click)="onSelectFilter(item)"
                  >
                    {{ item.name }}
                  </button>
                  <button
                    type="button"
                    class="saved-filters__delete"
                    aria-label="Delete saved filter"
                    title="Delete"
                    (click)="onDeleteFilter(item, $event)"
                  >
                    <lucide-icon [img]="trashIcon" [size]="13" [strokeWidth]="1.75" />
                  </button>
                </div>
              }
            }
          </div>
        }
      </div>

      @if (hasActiveFilters && !saveFormOpen()) {
        <button
          type="button"
          class="saved-filters__save-trigger"
          (click)="openSaveForm()"
        >
          Save this filter
        </button>
      }

      @if (saveFormOpen()) {
        <form class="saved-filters__save-form" (submit)="onSaveSubmit($event)">
          <input
            type="text"
            class="saved-filters__name-input"
            placeholder="Filter name..."
            aria-label="Filter name"
            [value]="filterName()"
            (input)="filterName.set($any($event.target).value)"
            (keydown.escape)="cancelSaveForm()"
          />
          <button
            type="submit"
            class="saved-filters__confirm-btn"
            [disabled]="saving() || !filterName().trim()"
          >
            {{ saving() ? 'Saving...' : 'Save' }}
          </button>
          <button
            type="button"
            class="saved-filters__cancel-btn"
            (click)="cancelSaveForm()"
          >
            Cancel
          </button>
        </form>
      }
    </div>
  `,
  styles: [`
    .saved-filters {
      position: relative;
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-2);
    }

    .saved-filters__picker {
      position: relative;
    }

    .saved-filters__btn,
    .saved-filters__save-trigger {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px var(--space-2);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      background-color: var(--color-page);
      color: var(--color-ink);
      font-family: var(--font-family-base);
      font-size: 12px;
      cursor: pointer;

      &:hover {
        border-color: var(--color-accent);
        color: var(--color-accent);
      }
    }

    .saved-filters__count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 16px;
      height: 16px;
      padding: 0 4px;
      border-radius: 999px;
      background-color: var(--color-border);
      color: var(--color-ink);
      font-size: 11px;
      font-variant-numeric: tabular-nums;
    }

    .saved-filters__menu {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      min-width: 220px;
      max-width: 300px;
      max-height: 260px;
      overflow-y: auto;
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      box-shadow: 0 4px 16px rgba(30, 42, 50, 0.12);
      z-index: 40;
    }

    .saved-filters__empty {
      padding: var(--space-3);
      font-size: 12px;
      color: var(--color-muted);
      text-align: center;
    }

    .saved-filters__row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: var(--border-width) solid var(--color-border);

      &:last-child {
        border-bottom: none;
      }

      &:hover {
        background-color: var(--color-row-hover);
      }
    }

    .saved-filters__apply {
      flex: 1;
      min-width: 0;
      padding: var(--space-2) var(--space-3);
      border: none;
      background: transparent;
      color: var(--color-ink);
      font-family: inherit;
      font-size: 13px;
      text-align: left;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
    }

    .saved-filters__delete {
      padding: var(--space-2);
      border: none;
      background: transparent;
      color: var(--color-muted);
      display: inline-flex;
      align-items: center;
      cursor: pointer;

      &:hover {
        color: var(--color-danger);
      }
    }

    .saved-filters__save-form {
      display: inline-flex;
      align-items: center;
      gap: var(--space-1);
    }

    .saved-filters__name-input {
      height: 26px;
      width: 150px;
      padding: 0 var(--space-2);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      background-color: var(--color-surface);
      color: var(--color-ink);
      font-family: inherit;
      font-size: 12px;
      outline: none;

      &:focus {
        border-color: var(--color-accent);
      }
    }

    .saved-filters__confirm-btn,
    .saved-filters__cancel-btn {
      height: 26px;
      padding: 0 var(--space-2);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      font-family: inherit;
      font-size: 12px;
      cursor: pointer;
    }

    .saved-filters__confirm-btn {
      background-color: var(--color-accent);
      border-color: var(--color-accent);
      color: #fff;

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .saved-filters__cancel-btn {
      background-color: var(--color-surface);
      color: var(--color-muted);
    }
  `],
})
export class SavedFiltersComponent implements OnInit, OnChanges {
  @Input() module = '';
  @Input() currentState: SavedFilterState = {};
  @Input() hasActiveFilters = false;

  @Output() applyFilter = new EventEmitter<SavedFilterState>();

  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly router = inject(Router, { optional: true });
  private readonly platformToolsService = inject(PlatformToolsService, {
    optional: true,
  });
  private readonly uiService = inject(UiService, { optional: true });

  readonly bookmarkIcon = Bookmark;
  readonly chevronIcon = ChevronDown;
  readonly trashIcon = Trash2;

  readonly filters = signal<SavedFilter[]>([]);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly pickerOpen = signal(false);
  readonly saveFormOpen = signal(false);
  readonly filterName = signal('');

  private get effectiveModule(): string {
    if (this.module.trim()) {
      return this.module.trim();
    }
    const urlPath = this.router?.url?.split('?')[0]?.replace(/^\/+/, '');
    return urlPath || 'default';
  }

  ngOnInit(): void {
    this.loadFilters();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['module'] && !changes['module'].firstChange) {
      this.loadFilters();
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target as Node)) {
      this.pickerOpen.set(false);
    }
  }

  togglePicker(event: MouseEvent): void {
    event.stopPropagation();
    this.pickerOpen.update((v) => !v);
  }

  openSaveForm(): void {
    this.filterName.set('');
    this.saveFormOpen.set(true);
    this.pickerOpen.set(false);
  }

  cancelSaveForm(): void {
    this.saveFormOpen.set(false);
    this.filterName.set('');
  }

  onSelectFilter(item: SavedFilter): void {
    this.pickerOpen.set(false);
    this.applyFilter.emit(item.filter ?? {});
  }

  onDeleteFilter(item: SavedFilter, event: MouseEvent): void {
    event.stopPropagation();
    if (!this.platformToolsService) {
      return;
    }
    this.platformToolsService.deleteSavedFilter(item._id).subscribe({
      next: (res) => {
        if (res.success) {
          this.filters.update((list) => list.filter((f) => f._id !== item._id));
          this.uiService?.success('Saved filter deleted');
        } else {
          this.uiService?.error(res.message || 'Could not delete filter');
        }
      },
      error: () => {
        this.uiService?.error('Could not delete filter');
      },
    });
  }

  onSaveSubmit(event: Event): void {
    event.preventDefault();
    const name = this.filterName().trim();
    if (!name || !this.platformToolsService) {
      return;
    }
    this.saving.set(true);
    this.platformToolsService
      .addSavedFilter({
        module: this.effectiveModule,
        name,
        filter: this.currentState,
      })
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success && res.data) {
            this.filters.update((list) => [res.data!, ...list]);
            this.saveFormOpen.set(false);
            this.filterName.set('');
            this.uiService?.success('Filter saved');
          } else {
            this.uiService?.error(res.message || 'Could not save filter');
          }
        },
        error: () => {
          this.saving.set(false);
          this.uiService?.error('Could not save filter');
        },
      });
  }

  private loadFilters(): void {
    if (!this.platformToolsService) {
      return;
    }
    this.loading.set(true);
    this.platformToolsService.getSavedFilters(this.effectiveModule).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && Array.isArray(res.data)) {
          this.filters.set(res.data);
        }
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }
}
