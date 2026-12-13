import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="ui-page-header">
      <div class="ui-page-header__text">
        <h1 class="ui-page-header__title">{{ title }}</h1>
        @if (subtitle) {
          <p class="ui-page-header__subtitle">{{ subtitle }}</p>
        }
      </div>
      <div class="ui-page-header__actions">
        <ng-content />
      </div>
    </header>
  `,
  styles: [`
    .ui-page-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--space-4);
      margin-bottom: var(--space-4);
    }

    .ui-page-header__text {
      min-width: 0;
    }

    .ui-page-header__title {
      margin: 0;
      font-size: 20px;
      font-weight: 600;
      color: var(--color-ink);
      line-height: 1.25;
    }

    .ui-page-header__subtitle {
      margin: var(--space-1) 0 0 0;
      font-size: 13px;
      color: var(--color-muted);
    }

    .ui-page-header__actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: var(--space-2);
      flex-shrink: 0;
    }

    @media (max-width: 767px) {
      .ui-page-header {
        flex-direction: column;
        align-items: stretch;
        gap: var(--space-3);
      }

      .ui-page-header__actions {
        width: 100%;
      }
    }
  `],
})
export class PageHeaderComponent {
  @Input({ required: true }) title = '';
  @Input() subtitle = '';
}
