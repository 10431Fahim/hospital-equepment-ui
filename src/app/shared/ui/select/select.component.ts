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

export interface SelectOption<T = string> {
  label: string;
  value: T;
  disabled?: boolean;
}

let nextSelectId = 0;

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
  ],
  template: `
    <div class="ui-field">
      @if (label) {
        <label class="ui-field__label" [for]="selectId">
          {{ label }}
          @if (required) {
            <span class="ui-field__required" aria-hidden="true">*</span>
          }
        </label>
      }

      <select
        [id]="selectId"
        class="ui-field__control ui-field__select"
        [class.ui-field__control--error]="!!error"
        [disabled]="disabled"
        [required]="required"
        [attr.aria-invalid]="error ? 'true' : null"
        [attr.aria-describedby]="describedBy"
        [value]="stringValue"
        (change)="onSelect($event)"
        (blur)="onBlur()"
      >
        @if (placeholder) {
          <option value="" [disabled]="!allowEmpty">{{ placeholder }}</option>
        }
        @for (opt of options; track opt.value) {
          <option [value]="opt.value" [disabled]="!!opt.disabled" [selected]="opt.value === value">
            {{ opt.label }}
          </option>
        }
      </select>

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
export class SelectComponent<T = string> implements ControlValueAccessor {
  private readonly cdr = inject(ChangeDetectorRef);

  @Input() selectId = `ui-select-${++nextSelectId}`;
  @Input() label = '';
  @Input() placeholder = '';
  @Input() allowEmpty = true;
  @Input() options: SelectOption<T>[] = [];
  @Input() required = false;
  @Input() disabled = false;
  @Input() error = '';
  @Input() helperText = '';
  @Input() value: T | '' | null = '';

  @Output() valueChange = new EventEmitter<T | ''>();

  private onChange: (value: T | '') => void = () => {};
  private onTouched: () => void = () => {};

  get stringValue(): string {
    return this.value === null || this.value === undefined ? '' : String(this.value);
  }

  get errorId(): string {
    return `${this.selectId}-error`;
  }

  get helperId(): string {
    return `${this.selectId}-helper`;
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

  writeValue(val: T | '' | null): void {
    this.value = val ?? '';
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: T | '') => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }

  onSelect(event: Event): void {
    const raw = (event.target as HTMLSelectElement).value;
    const matched = this.options.find((opt) => String(opt.value) === raw);
    const next = matched ? matched.value : '';
    this.value = next;
    this.onChange(next);
    this.valueChange.emit(next);
  }

  onBlur(): void {
    this.onTouched();
  }
}
