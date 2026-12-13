import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';
export type ButtonSize = 'md' | 'sm';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [type]="type"
      class="ui-btn"
      [class.ui-btn--primary]="variant === 'primary'"
      [class.ui-btn--secondary]="variant === 'secondary'"
      [class.ui-btn--danger]="variant === 'danger'"
      [class.ui-btn--sm]="size === 'sm'"
      [class.ui-btn--full]="fullWidth"
      [disabled]="disabled || loading"
      [attr.aria-busy]="loading ? 'true' : null"
      (click)="onClick($event)"
    >
      @if (loading) {
        <span class="ui-btn__spinner" aria-hidden="true"></span>
      }
      <ng-content />
    </button>
  `,
  styles: [`
    :host {
      display: inline-block;
    }

    :host(.full-width) {
      display: block;
      width: 100%;
    }

    .ui-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-2);
      min-height: 36px;
      padding: 0 var(--space-4);
      border-radius: var(--radius);
      border: var(--border-width) solid transparent;
      font-family: var(--font-family-base);
      font-size: var(--font-size-body);
      font-weight: 500;
      line-height: 1.2;
      cursor: pointer;
      white-space: nowrap;
      transition: background-color 0.12s ease, border-color 0.12s ease, color 0.12s ease;
    }

    .ui-btn--sm {
      min-height: 30px;
      padding: 0 var(--space-3);
      font-size: 13px;
    }

    .ui-btn--full {
      width: 100%;
    }

    .ui-btn--primary {
      background-color: var(--color-accent);
      color: var(--color-accent-contrast);
      border-color: var(--color-accent);
    }

    .ui-btn--primary:hover:not(:disabled) {
      background-color: var(--color-accent-hover);
      border-color: var(--color-accent-hover);
    }

    .ui-btn--secondary {
      background-color: var(--color-surface);
      color: var(--color-ink);
      border-color: var(--color-border);
    }

    .ui-btn--secondary:hover:not(:disabled) {
      background-color: var(--color-row-hover);
    }

    .ui-btn--danger {
      background-color: transparent;
      color: var(--color-danger);
      border-color: transparent;
    }

    .ui-btn--danger:hover:not(:disabled) {
      background-color: rgba(176, 58, 46, 0.08);
    }

    .ui-btn:focus-visible {
      outline: 2px solid var(--color-accent);
      outline-offset: 2px;
    }

    .ui-btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .ui-btn__spinner {
      width: 14px;
      height: 14px;
      border: 2px solid currentColor;
      border-right-color: transparent;
      border-radius: 50%;
      animation: ui-btn-spin 0.7s linear infinite;
    }

    @keyframes ui-btn-spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (max-width: 767px) {
      .ui-btn {
        min-height: var(--touch-target-min);
      }
    }
  `],
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() fullWidth = false;

  @Output() clicked = new EventEmitter<MouseEvent>();

  onClick(event: MouseEvent): void {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    this.clicked.emit(event);
  }
}
