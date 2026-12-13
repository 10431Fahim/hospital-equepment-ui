import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonComponent } from '../button/button.component';

export interface PageChangeEvent {
  currentPage: number;
  pageSize: number;
}

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (totalCount > 0) {
      <div class="ui-pagination">
        <div class="ui-pagination__summary">
          Showing {{ startItem }}–{{ endItem }} of {{ totalCount }}
        </div>

        <div class="ui-pagination__controls">
          <label class="ui-pagination__size">
            <span>Rows</span>
            <select
              class="ui-pagination__select"
              [value]="pageSize"
              (change)="onPageSizeChange($event)"
              aria-label="Rows per page"
            >
              @for (size of pageSizeOptions; track size) {
                <option [value]="size" [selected]="size === pageSize">{{ size }}</option>
              }
            </select>
          </label>

          <div class="ui-pagination__nav">
            <app-button
              variant="secondary"
              size="sm"
              [disabled]="currentPage <= 1"
              (clicked)="goToPage(currentPage - 1)"
            >
              Previous
            </app-button>

            <span class="ui-pagination__page">
              Page {{ currentPage }} of {{ totalPages }}
            </span>

            <app-button
              variant="secondary"
              size="sm"
              [disabled]="currentPage >= totalPages"
              (clicked)="goToPage(currentPage + 1)"
            >
              Next
            </app-button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .ui-pagination {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: var(--space-3);
      padding: var(--space-3) 0;
      font-size: 13px;
      color: var(--color-muted);
    }

    .ui-pagination__summary,
    .ui-pagination__page {
      font-variant-numeric: tabular-nums;
    }

    .ui-pagination__controls {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: var(--space-4);
    }

    .ui-pagination__size {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      font-weight: 400;
      color: var(--color-muted);
    }

    .ui-pagination__select {
      min-height: 30px;
      padding: 2px var(--space-2);
      background-color: var(--color-surface);
      color: var(--color-ink);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      font-family: var(--font-family-base);
      font-size: 13px;
      font-variant-numeric: tabular-nums;
    }

    .ui-pagination__nav {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
    }

    @media (max-width: 767px) {
      .ui-pagination {
        flex-direction: column;
        align-items: stretch;
      }

      .ui-pagination__controls {
        justify-content: space-between;
      }

      .ui-pagination__select {
        min-height: var(--touch-target-min);
      }
    }
  `],
})
export class PaginationComponent {
  @Input() totalCount = 0;
  @Input()
  set total(value: number) {
    this.totalCount = Number(value) || 0;
  }
  @Input() pageSize = 25;
  @Input() currentPage = 1;
  @Input()
  set page(value: number) {
    this.currentPage = Number(value) || 1;
  }
  @Input() pageSizeOptions: number[] = [10, 25, 50, 100];

  @Output() pageChange = new EventEmitter<PageChangeEvent>();

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.totalCount / Math.max(1, this.pageSize)));
  }

  get startItem(): number {
    if (this.totalCount === 0) {
      return 0;
    }
    return (this.currentPage - 1) * this.pageSize + 1;
  }

  get endItem(): number {
    return Math.min(this.totalCount, this.currentPage * this.pageSize);
  }

  goToPage(page: number): void {
    const clamped = Math.max(1, Math.min(this.totalPages, page));
    if (clamped === this.currentPage) {
      return;
    }
    this.currentPage = clamped;
    this.pageChange.emit({
      currentPage: this.currentPage,
      pageSize: this.pageSize,
    });
  }

  onPageSizeChange(event: Event): void {
    const nextSize = Number((event.target as HTMLSelectElement).value) || 25;
    this.pageSize = nextSize;
    this.currentPage = 1;
    this.pageChange.emit({
      currentPage: 1,
      pageSize: nextSize,
    });
  }
}
