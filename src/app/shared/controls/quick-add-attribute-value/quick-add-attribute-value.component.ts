import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  EventEmitter,
  Input,
  Output,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Plus } from 'lucide-angular';
import {
  AttributeValueItem,
  AttributeValueType,
} from '../../../interfaces/common/attribute.interface';
import { AttributeService } from '../../../services/common/attribute.service';
import { UiService } from '../../../services/core/ui.service';
import { ButtonComponent } from '../../ui';

@Component({
  selector: 'app-quick-add-attribute-value',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule, ButtonComponent],
  templateUrl: './quick-add-attribute-value.component.html',
  styleUrl: './quick-add-attribute-value.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuickAddAttributeValueComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly attributeService = inject(AttributeService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;

  @Input({ required: true }) attributeTypeId = '';
  @Input() attributeName = '';
  @Input() attributeUnit = '';
  @Input() valueType: AttributeValueType = 'list';
  @Input() nextSortOrder?: number;
  @Input() placeholder = '';
  @Input() disabled = false;

  @Output() valueAdded = new EventEmitter<AttributeValueItem>();

  readonly draftValue = signal('');
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);

  get resolvedPlaceholder(): string {
    if (this.placeholder) return this.placeholder;
    const label = this.attributeName || 'value';
    const unit = this.attributeUnit ? ` (${this.attributeUnit})` : '';
    return this.valueType === 'number'
      ? `Add ${label}${unit}, e.g. 2.75`
      : `Add ${label}${unit}`;
  }

  onValueChange(next: string): void {
    this.draftValue.set(next);
    if (this.error()) {
      this.error.set(null);
    }
  }

  submit(): void {
    if (this.disabled || this.saving() || !this.attributeTypeId) {
      return;
    }

    const trimmed = this.draftValue().trim();
    if (!trimmed) {
      this.error.set('Enter a value first.');
      return;
    }

    if (this.valueType === 'number' && !Number.isFinite(Number(trimmed))) {
      this.error.set('Must be a valid number.');
      return;
    }

    this.saving.set(true);
    this.error.set(null);

    this.attributeService
      .quickAddValue({
        attributeType: this.attributeTypeId,
        value: trimmed,
        ...(this.nextSortOrder !== undefined
          ? { sortOrder: this.nextSortOrder }
          : {}),
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (!res.success || !res.data) {
            const msg = res.message || 'Failed to add value.';
            this.error.set(msg);
            this.uiService.error(msg);
            return;
          }
          this.draftValue.set('');
          this.uiService.success(res.message || 'Attribute value added.');
          this.valueAdded.emit(res.data);
        },
        error: (err) => {
          this.saving.set(false);
          const msg = err?.error?.message || 'Failed to add value.';
          this.error.set(msg);
          this.uiService.error(msg);
        },
      });
  }
}
