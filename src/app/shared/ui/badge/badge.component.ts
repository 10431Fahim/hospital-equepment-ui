import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export type BadgeTone = 'neutral' | 'positive' | 'warning' | 'danger' | 'accent';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="ui-badge"
      [class.ui-badge--neutral]="tone === 'neutral'"
      [class.ui-badge--positive]="tone === 'positive'"
      [class.ui-badge--warning]="tone === 'warning'"
      [class.ui-badge--danger]="tone === 'danger'"
      [class.ui-badge--accent]="tone === 'accent'"
    >
      <ng-content />
    </span>
  `,
  styles: [`
    .ui-badge {
      display: inline-flex;
      align-items: center;
      gap: var(--space-1);
      padding: 2px var(--space-2);
      border-radius: var(--radius);
      border: var(--border-width) solid var(--color-border);
      font-size: 12px;
      font-weight: 500;
      line-height: 1.4;
      white-space: nowrap;
    }

    .ui-badge--neutral {
      background-color: var(--color-page);
      color: var(--color-muted);
      border-color: var(--color-border);
    }

    .ui-badge--positive {
      background-color: rgba(47, 125, 79, 0.1);
      color: var(--color-positive);
      border-color: rgba(47, 125, 79, 0.28);
    }

    .ui-badge--warning {
      background-color: rgba(183, 121, 31, 0.1);
      color: var(--color-warning);
      border-color: rgba(183, 121, 31, 0.28);
    }

    .ui-badge--danger {
      background-color: rgba(176, 58, 46, 0.1);
      color: var(--color-danger);
      border-color: rgba(176, 58, 46, 0.28);
    }

    .ui-badge--accent {
      background-color: rgba(31, 95, 91, 0.1);
      color: var(--color-accent);
      border-color: rgba(31, 95, 91, 0.28);
    }
  `],
})
export class BadgeComponent {
  @Input() tone: BadgeTone = 'neutral';
}
