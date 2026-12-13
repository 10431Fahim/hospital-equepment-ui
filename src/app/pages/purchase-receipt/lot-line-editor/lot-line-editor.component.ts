import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CopyPlus, LucideAngularModule, Plus, Trash2, X } from 'lucide-angular';
import { Observable, forkJoin, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import {
  AttributeTypeSummary,
  AttributeValueItem,
} from '../../../interfaces/common/attribute.interface';
import { CategoryItem } from '../../../interfaces/common/category.interface';
import {
  EffectiveLotFieldSetting,
  LotFieldConfig,
} from '../../../interfaces/common/lot-field-setting.interface';
import {
  ProductItem,
  ProductVariantItem,
  VariantAttributeValueInput,
} from '../../../interfaces/common/product.interface';
import { AttributeService } from '../../../services/common/attribute.service';
import { CategoryService } from '../../../services/common/category.service';
import { LotFieldSettingService } from '../../../services/common/lot-field-setting.service';
import { ProductService } from '../../../services/common/product.service';
import { UiService } from '../../../services/core/ui.service';
import { ResponsePayload } from '../../../interfaces/core/response-payload.interface';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  ButtonComponent,
  DateInputComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';
import { CostAllocationLineResult } from '../purchase-receipt.utils';

interface QuickSizeAttributeState {
  attributeType: AttributeTypeSummary;
  values: AttributeValueItem[];
  selectedValueId: string;
  newValueText: string;
}

@Component({
  selector: 'app-lot-line-editor',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    LucideAngularModule,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DateInputComponent,
    BadgeComponent,
    TakaPipe,
  ],
  templateUrl: './lot-line-editor.component.html',
  styleUrl: './lot-line-editor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LotLineEditorComponent implements OnChanges {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly productService = inject(ProductService);
  private readonly categoryService = inject(CategoryService);
  private readonly attributeService = inject(AttributeService);
  private readonly lotFieldSettingService = inject(LotFieldSettingService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly Trash2Icon = Trash2;
  readonly CopyPlusIcon = CopyPlus;
  readonly XIcon = X;

  @Input({ required: true }) linesArray!: FormArray<FormGroup>;
  @Input() products: ProductItem[] = [];
  @Input() canSeeCost = false;
  @Input() submitted = false;
  @Input() disabled = false;
  @Input() allocations: CostAllocationLineResult[] = [];

  @Output() addLineRequested = new EventEmitter<void>();
  @Output() duplicateLineRequested = new EventEmitter<number>();
  @Output() removeLineRequested = new EventEmitter<number>();
  @Output() linesChanged = new EventEmitter<void>();

  readonly variantsByProduct = signal<Record<string, ProductVariantItem[]>>({});
  readonly loadingVariantsFor = signal<Record<string, boolean>>({});
  readonly lotSettingsByCategory = signal<
    Record<string, EffectiveLotFieldSetting>
  >({});
  readonly loadingSettingsFor = signal<Record<string, boolean>>({});
  readonly categoriesById = signal<Record<string, CategoryItem>>({});

  // Inline "Add missing size" panel state
  readonly quickSizeLineIndex = signal<number | null>(null);
  readonly quickSizeLoading = signal(false);
  readonly quickSizeSaving = signal(false);
  readonly quickSizeAttributes = signal<QuickSizeAttributeState[]>([]);
  readonly quickSizeError = signal('');

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['products'] || changes['linesArray']) {
      this.syncLookupsForCurrentLines();
    }
  }

  productOptions(): SelectOption<string>[] {
    const selectedIds = new Set(
      (this.linesArray?.controls ?? [])
        .map((c) => String(c.controls['product']?.value ?? ''))
        .filter(Boolean),
    );
    return [...this.products]
      .filter((p) => p.isActive || selectedIds.has(p._id))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((p) => ({
        label: p.code ? `${p.name} (${p.code})` : p.name,
        value: p._id,
      }));
  }

  variantOptions(productId: string, selectedVariantId?: string): SelectOption<string>[] {
    const variants = this.variantsByProduct()[productId] ?? [];
    return variants
      .filter((v) => v.isActive || v._id === selectedVariantId)
      .map((v) => ({
        label: v.sku ? `${v.sizeLabel} — ${v.sku}` : v.sizeLabel,
        value: v._id,
      }));
  }

  hasVariants(productId: string): boolean {
    return (this.variantsByProduct()[productId]?.length ?? 0) > 0;
  }

  isLoadingVariants(productId: string): boolean {
    return Boolean(this.loadingVariantsFor()[productId]);
  }

  getProductCategoryId(productId: string): string {
    const product = this.products.find((p) => p._id === productId);
    if (!product?.category) {
      return '';
    }
    return typeof product.category === 'string'
      ? product.category
      : product.category._id;
  }

  getProduct(productId: string): ProductItem | undefined {
    return this.products.find((p) => p._id === productId);
  }

  getEnabledLotFields(productId: string): LotFieldConfig[] {
    const categoryId = this.getProductCategoryId(productId);
    if (!categoryId) {
      return [];
    }
    const setting = this.lotSettingsByCategory()[categoryId];
    if (!setting) {
      return [];
    }
    const product = this.getProduct(productId);
    const serialTracking =
      product?.serialTracking ?? setting.serialTracking ?? false;

    return (setting.fields || [])
      .filter(
        (f) =>
          f.enabled &&
          f.isActive !== false &&
          f.key !== 'lotNumber' &&
          f.key !== 'warehouse',
      )
      .map((f) => ({
        ...f,
        required:
          f.required || (f.key === 'serialNumber' && Boolean(serialTracking)),
      }));
  }

  isLoadingLotSettings(productId: string): boolean {
    const categoryId = this.getProductCategoryId(productId);
    return Boolean(categoryId && this.loadingSettingsFor()[categoryId]);
  }

  getListOptions(field: LotFieldConfig): SelectOption<string>[] {
    return (field.options || []).map((opt) => ({
      label: opt,
      value: opt,
    }));
  }

  getLotFieldsGroup(line: FormGroup): FormGroup {
    return line.controls['lotFields'] as FormGroup;
  }

  onProductChange(index: number, productId: string): void {
    const line = this.linesArray.at(index);
    if (!line) {
      return;
    }
    line.controls['variant'].setValue('');
    if (this.quickSizeLineIndex() === index) {
      this.closeQuickSize();
    }
    if (productId) {
      this.ensureVariantsLoaded(productId);
      this.ensureLotSettingsLoaded(productId, line);
    } else {
      this.rebuildLotFieldsGroup(line, []);
    }
    this.linesChanged.emit();
  }

  onValueChange(): void {
    this.linesChanged.emit();
  }

  isDuplicateInReceipt(index: number): boolean {
    const line = this.linesArray.at(index);
    if (!line) {
      return false;
    }
    const product = String(line.controls['product'].value ?? '').trim();
    const variant = String(line.controls['variant'].value ?? '').trim();
    const lotNumber = String(line.controls['lotNumber'].value ?? '');
    if (!product || !lotNumber) {
      return false;
    }
    const key = `${product}::${variant}::${lotNumber}`;
    let count = 0;
    for (let i = 0; i < this.linesArray.length; i++) {
      const other = this.linesArray.at(i);
      const otherKey = `${String(other.controls['product'].value ?? '').trim()}::${String(other.controls['variant'].value ?? '').trim()}::${String(other.controls['lotNumber'].value ?? '')}`;
      if (otherKey === key) {
        count++;
      }
    }
    return count > 1;
  }

  lineError(line: FormGroup, controlName: string): string {
    const ctrl = line.controls[controlName];
    if (!ctrl || !ctrl.errors || (!ctrl.touched && !this.submitted)) {
      return '';
    }
    if (ctrl.errors['required']) {
      return 'Required';
    }
    if (ctrl.errors['min']) {
      return controlName === 'quantity' ? 'Min 1' : 'Min 0';
    }
    if (ctrl.errors['pattern']) {
      return 'Whole number';
    }
    return 'Invalid';
  }

  lotFieldError(line: FormGroup, key: string): string {
    const group = this.getLotFieldsGroup(line);
    const ctrl = group?.controls[key];
    if (!ctrl || !ctrl.errors || (!ctrl.touched && !this.submitted)) {
      return '';
    }
    if (ctrl.errors['required']) {
      return 'Required';
    }
    return 'Invalid';
  }

  getLineSubtotal(line: FormGroup): number {
    const qty = Number(line.controls['quantity'].value) || 0;
    const price = Number(line.controls['unitPrice'].value) || 0;
    return qty * price;
  }

  // --- Inline "Add missing size" ---

  openQuickSize(index: number): void {
    const line = this.linesArray.at(index);
    const productId = String(line?.controls['product'].value ?? '').trim();
    if (!productId || this.disabled) {
      return;
    }

    this.quickSizeLineIndex.set(index);
    this.quickSizeError.set('');
    this.quickSizeAttributes.set([]);
    this.quickSizeLoading.set(true);

    const categoryId = this.getProductCategoryId(productId);
    if (!categoryId) {
      this.quickSizeLoading.set(false);
      this.quickSizeError.set('Product has no category configured.');
      return;
    }

    const cachedCat = this.categoriesById()[categoryId];
    const cat$: Observable<ResponsePayload<CategoryItem>> = cachedCat
      ? of({ success: true, data: cachedCat })
      : this.categoryService.getCategoryById(categoryId);

    cat$
      .pipe(
        switchMap((res: ResponsePayload<CategoryItem>) => {
          const cat = res.data;
          if (!cat) {
            return of({ cat: null as CategoryItem | null, valuesByType: [] as QuickSizeAttributeState[] });
          }
          this.categoriesById.update((prev) => ({
            ...prev,
            [categoryId]: cat,
          }));
          const attrTypes = (cat.attributes || []).filter(
            (a): a is AttributeTypeSummary =>
              typeof a === 'object' && a !== null && '_id' in a,
          );
          if (attrTypes.length === 0) {
            return of({ cat, valuesByType: [] as QuickSizeAttributeState[] });
          }
          return forkJoin(
            attrTypes.map((attr) =>
              this.attributeService.getAllValues({
                attributeType: attr._id,
                isActive: true,
                pageSize: 200,
              }),
            ),
          ).pipe(
            switchMap((results) =>
              of({
                cat,
                valuesByType: attrTypes.map((attr, idx) => ({
                  attributeType: attr,
                  values: results[idx]?.data ?? [],
                  selectedValueId: '',
                  newValueText: '',
                })),
              }),
            ),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: ({ cat, valuesByType }) => {
          this.quickSizeLoading.set(false);
          if (!cat) {
            this.quickSizeError.set('Could not load category attributes.');
            return;
          }
          this.quickSizeAttributes.set(valuesByType);
        },
        error: () => {
          this.quickSizeLoading.set(false);
          this.quickSizeError.set('Failed to load size attributes.');
        },
      });
  }

  closeQuickSize(): void {
    this.quickSizeLineIndex.set(null);
    this.quickSizeAttributes.set([]);
    this.quickSizeError.set('');
  }

  getQuickSizeValueOptions(state: QuickSizeAttributeState): SelectOption<string>[] {
    return state.values.map((v) => ({
      label: state.attributeType.unit
        ? `${v.value} ${state.attributeType.unit}`
        : v.value,
      value: v._id,
    }));
  }

  saveQuickSize(index: number): void {
    const line = this.linesArray.at(index);
    const productId = String(line?.controls['product'].value ?? '').trim();
    if (!productId || this.quickSizeSaving()) {
      return;
    }

    const states = this.quickSizeAttributes();
    for (const s of states) {
      if (!s.selectedValueId && !s.newValueText.trim()) {
        this.quickSizeError.set(
          `Select or enter a value for ${s.attributeType.name}.`,
        );
        return;
      }
    }

    this.quickSizeError.set('');
    this.quickSizeSaving.set(true);

    const valueCalls: Array<Observable<{ data?: { _id: string } }>> = states.map(
      (s) => {
        if (s.newValueText.trim()) {
          return this.attributeService.quickAddValue({
            attributeType: s.attributeType._id,
            value: s.newValueText.trim(),
          });
        }
        return of({ data: { _id: s.selectedValueId } });
      },
    );

    const resolve$: Observable<Array<{ data?: { _id: string } }>> =
      valueCalls.length > 0 ? forkJoin(valueCalls) : of([]);

    resolve$
      .pipe(
        switchMap((valResults) => {
          const attributeValues: VariantAttributeValueInput[] = states.map(
            (s, i) => ({
              attributeType: s.attributeType._id,
              attributeValue: valResults[i]?.data?._id ?? s.selectedValueId,
            }),
          );
          return this.productService.getOrCreateVariant({
            product: productId,
            attributeValues,
          });
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.quickSizeSaving.set(false);
          if (res.success && res.data) {
            const created = res.data;
            this.variantsByProduct.update((prev) => {
              const existing = prev[productId] ?? [];
              const filtered = existing.filter((v) => v._id !== created._id);
              return {
                ...prev,
                [productId]: [...filtered, created],
              };
            });
            line.controls['variant'].setValue(created._id);
            this.uiService.success(`Size "${created.sizeLabel}" ready`);
            this.closeQuickSize();
            this.linesChanged.emit();
          } else {
            this.quickSizeError.set(res.message || 'Could not create size.');
          }
        },
        error: (err) => {
          this.quickSizeSaving.set(false);
          this.quickSizeError.set(
            err?.error?.message || 'Failed to create size.',
          );
        },
      });
  }

  private syncLookupsForCurrentLines(): void {
    if (!this.linesArray) {
      return;
    }
    for (const line of this.linesArray.controls) {
      const productId = String(line.controls['product']?.value ?? '').trim();
      if (productId) {
        this.ensureVariantsLoaded(productId);
        this.ensureLotSettingsLoaded(productId, line);
      }
    }
  }

  private ensureVariantsLoaded(productId: string): void {
    if (
      this.variantsByProduct()[productId] ||
      this.loadingVariantsFor()[productId]
    ) {
      return;
    }
    this.loadingVariantsFor.update((prev) => ({ ...prev, [productId]: true }));
    this.productService
      .getVariantsByProduct(productId, { page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingVariantsFor.update((prev) => ({
            ...prev,
            [productId]: false,
          }));
          if (res.success && res.data) {
            this.variantsByProduct.update((prev) => ({
              ...prev,
              [productId]: res.data ?? [],
            }));
          }
        },
        error: () => {
          this.loadingVariantsFor.update((prev) => ({
            ...prev,
            [productId]: false,
          }));
        },
      });
  }

  private ensureLotSettingsLoaded(productId: string, line: FormGroup): void {
    const categoryId = this.getProductCategoryId(productId);
    if (!categoryId) {
      return;
    }
    const cached = this.lotSettingsByCategory()[categoryId];
    if (cached) {
      this.rebuildLotFieldsGroup(line, this.getEnabledLotFields(productId));
      return;
    }
    if (this.loadingSettingsFor()[categoryId]) {
      return;
    }
    this.loadingSettingsFor.update((prev) => ({
      ...prev,
      [categoryId]: true,
    }));
    this.lotFieldSettingService
      .getByCategory(categoryId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingSettingsFor.update((prev) => ({
            ...prev,
            [categoryId]: false,
          }));
          if (res.success && res.data) {
            this.lotSettingsByCategory.update((prev) => ({
              ...prev,
              [categoryId]: res.data!,
            }));
            for (const ctrl of this.linesArray.controls) {
              const pId = String(ctrl.controls['product']?.value ?? '').trim();
              if (pId && this.getProductCategoryId(pId) === categoryId) {
                this.rebuildLotFieldsGroup(
                  ctrl,
                  this.getEnabledLotFields(pId),
                );
              }
            }
          }
        },
        error: () => {
          this.loadingSettingsFor.update((prev) => ({
            ...prev,
            [categoryId]: false,
          }));
        },
      });
  }

  private rebuildLotFieldsGroup(
    line: FormGroup,
    fields: LotFieldConfig[],
  ): void {
    const existingGroup = line.controls['lotFields'] as FormGroup | undefined;
    const existingRaw = existingGroup?.getRawValue() ?? {};
    const controls: Record<string, unknown> = {};

    for (const field of fields) {
      const currentVal = existingRaw[field.key];
      const defaultValue =
        field.type === 'boolean'
          ? Boolean(currentVal)
          : currentVal !== undefined && currentVal !== null
            ? currentVal
            : '';
      const validators = field.required ? [Validators.required] : [];
      controls[field.key] = this.fb.control(defaultValue, validators);
    }

    line.setControl('lotFields', this.fb.group(controls));
  }
}
