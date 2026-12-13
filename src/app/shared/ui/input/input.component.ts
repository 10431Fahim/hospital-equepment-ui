import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  forwardRef,
  inject,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let nextInputId = 0;

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
  template: `
    <div class="ui-field">
      @if (label) {
        <label class="ui-field__label" [for]="inputId">
          {{ label }}
          @if (required) {
            <span class="ui-field__required" aria-hidden="true">*</span>
          }
        </label>
      }

      <input
        [id]="inputId"
        class="ui-field__control"
        [class.ui-field__control--error]="!!error"
        [class.ui-field__control--num]="align === 'right'"
        [type]="type"
        [placeholder]="placeholder"
        [disabled]="disabled"
        [readOnly]="readonly"
        [required]="required"
        [attr.min]="min ?? null"
        [attr.max]="max ?? null"
        [attr.step]="step ?? null"
        [attr.autocomplete]="autocomplete ?? null"
        [attr.aria-invalid]="error ? 'true' : null"
        [attr.aria-describedby]="describedBy"
        [value]="value ?? ''"
        (input)="onInput($event)"
        (blur)="onBlur()"
      />

      @if (error) {
        <p class="ui-field__error" [id]="errorId" role="alert">{{ error }}</p>
      } @else if (helperText) {
        <p class="ui-field__helper" [id]="helperId">{{ helperText }}</p>
      }
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }

    .ui-field {
      display: flex;
      flex-direction: column;
      gap: var(--space-1);
    }

    .ui-field__label {
      font-size: 13px;
      font-weight: 500;
      color: var(--color-ink);
      line-height: 1.3;
    }

    .ui-field__required {
      color: var(--color-danger);
      margin-left: 2px;
    }

    .ui-field__control {
      width: 100%;
      min-height: 36px;
      padding: var(--space-2) var(--space-3);
      background-color: var(--color-surface);
      color: var(--color-ink);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      font-family: var(--font-family-base);
      font-size: var(--font-size-body);
      line-height: 1.4;
      transition: border-color 0.12s ease;
    }

    .ui-field__control::placeholder {
      color: var(--color-muted);
    }

    .ui-field__control:focus {
      outline: none;
      border-color: var(--color-accent);
    }

    .ui-field__control:disabled {
      background-color: var(--color-page);
      color: var(--color-muted);
      cursor: not-allowed;
    }

    .ui-field__control--error {
      border-color: var(--color-danger);
    }

    .ui-field__control--error:focus {
      border-color: var(--color-danger);
    }

    .ui-field__control--num {
      font-variant-numeric: tabular-nums;
      text-align: right;
    }

    .ui-field__error {
      margin: 0;
      font-size: 12px;
      color: var(--color-danger);
      line-height: 1.35;
    }

    .ui-field__helper {
      margin: 0;
      font-size: 12px;
      color: var(--color-muted);
      line-height: 1.35;
    }

    @media (max-width: 767px) {
      .ui-field__control {
        min-height: var(--touch-target-min);
      }
    }
  `],
})
export class InputComponent implements ControlValueAccessor {
  private readonly cdr = inject(ChangeDetectorRef);

  @Input() inputId = `ui-input-${++nextInputId}`;
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type: 'text' | 'number' | 'email' | 'password' | 'tel' | 'search' = 'text';
  @Input() align: 'left' | 'right' = 'left';
  @Input() required = false;
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() error = '';
  @Input() helperText = '';
  @Input() min?: number | string;
  @Input() max?: number | string;
  @Input() step?: number | string;
  @Input() autocomplete?: string;
  @Input() value: string | number | null = '';

  @Output() valueChange = new EventEmitter<string>();

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  get errorId(): string {
    return `${this.inputId}-error`;
  }

  get helperId(): string {
    return `${this.inputId}-helper`;
  }

  get describedBy(): string | null {
    if (this.error) {
      return this.errorId;
    }
    if (this.helperText) {
      return this.helperId;
    }
    return null;
  }

  writeValue(val: string | number | null): void {
    this.value = val ?? '';
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }

  onInput(event: Event): void {
    const next = (event.target as HTMLInputElement).value;
    this.value = next;
    this.onChange(next);
    this.valueChange.emit(next);
  }

  onBlur(): void {
    this.onTouched();
  }
}
