import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Input,
  OnChanges,
  SimpleChanges,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import {
  CheckCircle2,
  LucideAngularModule,
  Plus,
  XCircle,
} from 'lucide-angular';
import { forkJoin, of } from 'rxjs';
import {
  AttributeTypeSummary,
  AttributeValueItem,
} from '../../../interfaces/common/attribute.interface';
import {
  ProductVariantItem,
  VariantAttributeValueInput,
} from '../../../interfaces/common/product.interface';
import { AttributeService } from '../../../services/common/attribute.service';
import { ProductService } from '../../../services/common/product.service';
import { UiService } from '../../../services/core/ui.service';
import { QuickAddAttributeValueComponent } from '../../../shared/controls/quick-add-attribute-value/quick-add-attribute-value.component';
import { CanDirective } from '../../../shared/directives/can.directive';
import {
  BadgeComponent,
  ButtonComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

@Component({
  selector: 'app-product-variants',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule,
    CanDirective,
    BadgeComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    QuickAddAttributeValueComponent,
  ],
  templateUrl: './product-variants.component.html',
  styleUrl: './product-variants.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductVariantsComponent implements OnChanges {
  private readonly destroyRef = inject(DestroyRef);
  private readonly productService = inject(ProductService);
  private readonly attributeService = inject(AttributeService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly CheckCircleIcon = CheckCircle2;
  readonly XCircleIcon = XCircle;

  @Input({ required: true }) productId = '';
  @Input() attributes: AttributeTypeSummary[] = [];

  readonly variants = signal<ProductVariantItem[]>([]);
  readonly loadingVariants = signal(false);
  readonly loadingValues = signal(false);
  readonly savingVariant = signal(false);

  readonly valuesByAttribute = signal<Record<string, AttributeValueItem[]>>({});
  readonly selectedValues = signal<Record<string, string>>({});
  readonly newSku = signal('');
  readonly newReorderLevel = signal('');
  readonly formError = signal<string | null>(null);

  readonly sortedAttributes = computed(() =>
    [...(this.attributes ?? [])].sort(
      (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name),
    ),
  );

  readonly previewLabel = computed(() => {
    const attrs = this.sortedAttributes();
    const selected = this.selectedValues();
    const valuesMap = this.valuesByAttribute();

    const parts: string[] = [];
    for (const attr of attrs) {
      const valId = selected[attr._id];
      if (!valId) continue;
      const found = (valuesMap[attr._id] ?? []).find((v) => v._id === valId);
      if (found) {
        parts.push(found.value);
      }
    }
    return parts.join('*');
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['productId'] && this.productId) {
      this.loadVariants();
    }
    if (changes['attributes']) {
      this.selectedValues.set({});
      this.loadAttributeValues();
    }
  }

  loadVariants(): void {
    if (!this.productId) return;
    this.loadingVariants.set(true);
    this.productService
      .getVariantsByProduct(this.productId, { page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingVariants.set(false);
          if (res.success) {
            this.variants.set(res.data ?? []);
          } else {
            this.uiService.error(res.message || 'Could not load size variants.');
          }
        },
        error: () => {
          this.loadingVariants.set(false);
          this.uiService.error('Could not load size variants.');
        },
      });
  }

  private loadAttributeValues(): void {
    const attrs = this.sortedAttributes();
    if (attrs.length === 0) {
      this.valuesByAttribute.set({});
      return;
    }

    this.loadingValues.set(true);
    const requests = attrs.map((attr) =>
      this.attributeService.getAllValues({
        attributeType: attr._id,
        isActive: true,
        page: 1,
        pageSize: 200,
      }),
    );

    (requests.length > 0 ? forkJoin(requests) : of([]))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (responses) => {
          this.loadingValues.set(false);
          const map: Record<string, AttributeValueItem[]> = {};
          attrs.forEach((attr, idx) => {
            map[attr._id] = responses[idx]?.data ?? [];
          });
          this.valuesByAttribute.set(map);
        },
        error: () => {
          this.loadingValues.set(false);
        },
      });
  }

  getValueOptions(attrId: string): SelectOption<string>[] {
    const items = this.valuesByAttribute()[attrId] ?? [];
    return items.map((item) => ({
      label: item.value,
      value: item._id,
    }));
  }

  getNextSortOrder(attrId: string): number {
    const items = this.valuesByAttribute()[attrId] ?? [];
    if (items.length === 0) return 1;
    return Math.max(...items.map((item) => item.sortOrder ?? 0)) + 1;
  }

  onSelectValue(attrId: string, valueId: string): void {
    this.selectedValues.update((prev) => ({
      ...prev,
      [attrId]: valueId,
    }));
    if (this.formError()) {
      this.formError.set(null);
    }
  }

  onQuickValueAdded(attrId: string, created: AttributeValueItem): void {
    this.valuesByAttribute.update((prev) => {
      const existing = prev[attrId] ?? [];
      const alreadyExists = existing.some((item) => item._id === created._id);
      const nextList = alreadyExists ? existing : [...existing, created];
      return {
        ...prev,
        [attrId]: nextList,
      };
    });
    this.onSelectValue(attrId, created._id);
  }

  addVariant(): void {
    if (!this.productId || this.savingVariant()) return;

    const attrs = this.sortedAttributes();
    const selected = this.selectedValues();
    const attributeValues: VariantAttributeValueInput[] = [];

    for (const attr of attrs) {
      const valId = selected[attr._id];
      if (!valId) {
        this.formError.set(`Select a value for ${attr.name}.`);
        return;
      }
      attributeValues.push({
        attributeType: attr._id,
        attributeValue: valId,
      });
    }

    const reorderRaw = this.newReorderLevel().trim();
    let reorderLevel: number | undefined;
    if (reorderRaw !== '') {
      const parsed = Number(reorderRaw);
      if (!Number.isInteger(parsed) || parsed < 0) {
        this.formError.set('Reorder level must be a whole number (0 or more).');
        return;
      }
      reorderLevel = parsed;
    }

    this.formError.set(null);
    this.savingVariant.set(true);

    this.productService
      .createVariant({
        product: this.productId,
        attributeValues,
        ...(this.newSku().trim() ? { sku: this.newSku().trim() } : {}),
        ...(reorderLevel !== undefined ? { reorderLevel } : {}),
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.savingVariant.set(false);
          if (!res.success) {
            const msg = res.message || 'Could not add size variant.';
            this.formError.set(msg);
            this.uiService.error(msg);
            return;
          }
          this.uiService.success(res.message || 'Size variant added.');
          this.selectedValues.set({});
          this.newSku.set('');
          this.newReorderLevel.set('');
          this.loadVariants();
        },
        error: (err) => {
          this.savingVariant.set(false);
          const msg = err?.error?.message || 'Could not add size variant.';
          this.formError.set(msg);
          this.uiService.error(msg);
        },
      });
  }

  toggleVariantActive(variant: ProductVariantItem): void {
    if (variant.isActive) {
      const label = variant.sizeLabel || 'this variant';
      this.uiService
        .confirm({
          title: 'Deactivate size variant',
          message: `Deactivate size "${label}"? It will no longer appear in new purchases or cases.`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((confirmed) => {
          if (confirmed) {
            this.applySetActive(variant, false);
          }
        });
      return;
    }

    this.applySetActive(variant, true);
  }

  private applySetActive(variant: ProductVariantItem, isActive: boolean): void {
    this.productService
      .setVariantActive(variant._id, isActive)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success(
              res.message ||
                (isActive ? 'Size variant activated.' : 'Size variant deactivated.'),
            );
            this.loadVariants();
          } else {
            this.uiService.error(
              res.message || 'Could not update size variant status.',
            );
          }
        },
        error: (err) => {
          this.uiService.error(
            err?.error?.message || 'Could not update size variant status.',
          );
        },
      });
  }

  formatAttributeSummary(variant: ProductVariantItem): string {
    const parts = (variant.attributeValues ?? []).map((entry) => {
      const typeName =
        typeof entry.attributeType === 'object' && entry.attributeType !== null
          ? entry.attributeType.name
          : '';
      const valText =
        typeof entry.attributeValue === 'object' && entry.attributeValue !== null
          ? entry.attributeValue.value
          : '';
      return typeName && valText ? `${typeName}: ${valText}` : valText || typeName;
    });
    return parts.filter(Boolean).join(' · ') || '—';
  }
}
