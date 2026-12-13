import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  disabled?: boolean;
}

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ui-tabs" role="tablist">
      @for (tab of tabs; track tab.id) {
        <button
          type="button"
          role="tab"
          class="ui-tabs__item"
          [class.ui-tabs__item--active]="tab.id === activeTab"
          [attr.aria-selected]="tab.id === activeTab ? 'true' : 'false'"
          [disabled]="!!tab.disabled"
          (click)="selectTab(tab)"
        >
          <span>{{ tab.label }}</span>
          @if (tab.count !== undefined && tab.count !== null) {
            <span class="ui-tabs__count">{{ tab.count }}</span>
          }
        </button>
      }
    </div>
  `,
  styles: [`
    .ui-tabs {
      display: flex;
      align-items: center;
      gap: var(--space-1);
      border-bottom: var(--border-width) solid var(--color-border);
      overflow-x: auto;
      scrollbar-width: none;
    }

    .ui-tabs::-webkit-scrollbar {
      display: none;
    }

    .ui-tabs__item {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      min-height: 40px;
      padding: var(--space-2) var(--space-3);
      border: none;
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
      background: transparent;
      color: var(--color-muted);
      font-family: var(--font-family-base);
      font-size: var(--font-size-body);
      font-weight: 500;
      white-space: nowrap;
      cursor: pointer;
      transition: color 0.12s ease, border-color 0.12s ease;
    }

    .ui-tabs__item:hover:not(:disabled) {
      color: var(--color-ink);
    }

    .ui-tabs__item--active {
      color: var(--color-accent);
      border-bottom-color: var(--color-accent);
    }

    .ui-tabs__item:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .ui-tabs__count {
      padding: 1px 6px;
      border-radius: var(--radius);
      background-color: var(--color-page);
      border: var(--border-width) solid var(--color-border);
      font-size: 11px;
      font-variant-numeric: tabular-nums;
      color: var(--color-muted);
    }

    .ui-tabs__item--active .ui-tabs__count {
      color: var(--color-accent);
      border-color: rgba(31, 95, 91, 0.28);
      background-color: rgba(31, 95, 91, 0.08);
    }

    @media (max-width: 767px) {
      .ui-tabs__item {
        min-height: var(--touch-target-min);
      }
    }
  `],
})
export class TabsComponent {
  @Input() tabs: TabItem[] = [];
  @Input() activeTab = '';

  @Output() tabChange = new EventEmitter<string>();

  selectTab(tab: TabItem): void {
    if (tab.disabled || tab.id === this.activeTab) {
      return;
    }
    this.activeTab = tab.id;
    this.tabChange.emit(tab.id);
  }
}
