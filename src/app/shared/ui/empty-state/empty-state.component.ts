import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ui-empty">
      @if (title) {
        <h3 class="ui-empty__title">{{ title }}</h3>
      }
      <p class="ui-empty__message">{{ message }}</p>
      @if (actionLabel) {
        <div class="ui-empty__action">
          <app-button variant="secondary" (clicked)="actionClick.emit()">
            {{ actionLabel }}
          </app-button>
        </div>
      }
      <ng-content />
    </div>
  `,
  styles: [`
    .ui-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: var(--space-8) var(--space-4);
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
    }

    .ui-empty__title {
      margin: 0 0 var(--space-1) 0;
      font-size: 15px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .ui-empty__message {
      margin: 0;
      max-width: 420px;
      font-size: var(--font-size-body);
      color: var(--color-muted);
      line-height: 1.45;
    }

    .ui-empty__action {
      margin-top: var(--space-4);
    }
  `],
})
export class EmptyStateComponent {
  @Input() title = '';
  @Input() message = 'No records match the current filter.';
  @Input() actionLabel = '';

  @Output() actionClick = new EventEmitter<void>();
}
