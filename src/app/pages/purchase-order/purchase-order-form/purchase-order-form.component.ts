import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  ArrowLeft,
  LucideAngularModule,
  Plus,
  Save,
  Trash2,
} from 'lucide-angular';
import { forkJoin } from 'rxjs';
import {
  ProductItem,
  ProductVariantItem,
} from '../../../interfaces/common/product.interface';
import {
  PurchaseOrderItem,
  PurchaseOrderLinePayload,
  SavePurchaseOrderPayload,
} from '../../../interfaces/common/purchase-order.interface';
import { SupplierItem } from '../../../interfaces/common/supplier.interface';
import { ProductService } from '../../../services/common/product.service';
import { PurchaseOrderService } from '../../../services/common/purchase-order.service';
import { SupplierService } from '../../../services/common/supplier.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  ButtonComponent,
  DateInputComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

@Component({
  selector: 'app-purchase-order-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DateInputComponent,
    TakaPipe,
  ],
  templateUrl: './purchase-order-form.component.html',
  styleUrl: './purchase-order-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseOrderFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly purchaseOrderService = inject(PurchaseOrderService);
  private readonly supplierService = inject(SupplierService);
  private readonly productService = inject(ProductService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PlusIcon = Plus;
  readonly SaveIcon = Save;
  readonly Trash2Icon = Trash2;

  readonly orderId = signal<string>('');
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly existingOrder = signal<PurchaseOrderItem | null>(null);
  readonly suppliers = signal<SupplierItem[]>([]);
  readonly products = signal<ProductItem[]>([]);
  readonly variantsByProduct = signal<Record<string, ProductVariantItem[]>>({});
  readonly loadingVariantsFor = signal<Record<string, boolean>>({});

  readonly isEditMode = computed(() => Boolean(this.orderId()));
  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());
  readonly canSave = computed(() =>
    this.isEditMode()
      ? this.permissionService.can('purchaseOrders', 'edit')
      : this.permissionService.can('purchaseOrders', 'create'),
  );

  readonly supplierOptions = computed<SelectOption<string>[]>(() => {
    const selectedId = this.form.controls.supplier.value;
    return this.suppliers()
      .filter((s) => s.isActive || s._id === selectedId)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((s) => ({
        label: s.isActive ? s.name : `${s.name} (Inactive)`,
        value: s._id,
      }));
  });

  readonly productOptions = computed<SelectOption<string>[]>(() => {
    const selectedIds = new Set(
      this.linesArray.controls
        .map((c) => c.controls['product'].value as string)
        .filter(Boolean),
    );
    return this.products()
      .filter((p) => p.isActive || selectedIds.has(p._id))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((p) => ({
        label: p.code ? `${p.name} (${p.code})` : p.name,
        value: p._id,
      }));
  });

  readonly form = this.fb.group({
    date: [this.todayIso(), [Validators.required]],
    supplier: ['', [Validators.required]],
    expectedDate: [''],
    note: [''],
    lines: this.fb.array<FormGroup>([this.createLineGroup()]),
  });

  get linesArray(): FormArray<FormGroup> {
    return this.form.controls.lines;
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.orderId.set(id);
    this.loadLookups(id);
  }

  createLineGroup(initial?: {
    product?: string;
    variant?: string;
    quantity?: number;
    expectedUnitPrice?: number;
  }): FormGroup {
    const group = this.fb.group({
      product: [initial?.product ?? '', [Validators.required]],
      variant: [initial?.variant ?? ''],
      quantity: [
        initial?.quantity ?? 1,
        [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)],
      ],
      expectedUnitPrice: [
        initial?.expectedUnitPrice ?? 0,
        [Validators.min(0), Validators.pattern(/^\d+$/)],
      ],
    });

    group.controls.product.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((productId) => {
        group.controls.variant.setValue('', { emitEvent: false });
        if (productId) {
          this.ensureVariantsLoaded(productId);
        }
      });

    return group;
  }

  addLine(): void {
    this.linesArray.push(this.createLineGroup());
  }

  removeLine(index: number): void {
    if (this.linesArray.length <= 1) {
      return;
    }
    this.linesArray.removeAt(index);
  }

  getVariantOptions(line: FormGroup): SelectOption<string>[] {
    const productId = line.controls['product'].value as string;
    if (!productId) {
      return [];
    }
    const variants = this.variantsByProduct()[productId] ?? [];
    const currentVariantId = line.controls['variant'].value as string;
    return variants
      .filter((v) => v.isActive || v._id === currentVariantId)
      .map((v) => ({
        label: v.sku ? `${v.sizeLabel} (${v.sku})` : v.sizeLabel,
        value: v._id,
      }));
  }

  getVariantPlaceholder(line: FormGroup): string {
    const productId = line.controls['product'].value as string;
    if (!productId) {
      return 'Select product first';
    }
    if (this.loadingVariantsFor()[productId]) {
      return 'Loading sizes...';
    }
    const variants = this.variantsByProduct()[productId] ?? [];
    return variants.length > 0 ? 'Optional size' : 'No sizes';
  }

  getLineTotal(line: FormGroup): number {
    const qty = Number(line.controls['quantity'].value) || 0;
    const price = Number(line.controls['expectedUnitPrice'].value) || 0;
    return qty * price;
  }

  getTotalQuantity(): number {
    return this.linesArray.controls.reduce(
      (sum, line) => sum + (Number(line.controls['quantity'].value) || 0),
      0,
    );
  }

  getTotalAmount(): number {
    return this.linesArray.controls.reduce(
      (sum, line) => sum + this.getLineTotal(line),
      0,
    );
  }

  getFieldError(controlName: 'date' | 'supplier'): string {
    const control = this.form.controls[controlName];
    if (!control.invalid || (!control.touched && !this.submitted())) {
      return '';
    }
    if (control.hasError('required')) {
      return controlName === 'supplier'
        ? 'Supplier is required.'
        : 'Order date is required.';
    }
    return '';
  }

  getLineError(
    line: FormGroup,
    field: 'product' | 'quantity' | 'expectedUnitPrice',
  ): string {
    const control = line.controls[field];
    if (!control.invalid || (!control.touched && !this.submitted())) {
      return '';
    }
    if (control.hasError('required')) {
      return field === 'product' ? 'Product is required.' : 'Required.';
    }
    if (control.hasError('min')) {
      return field === 'quantity' ? 'Min 1.' : 'Min 0.';
    }
    if (control.hasError('pattern')) {
      return 'Whole number only.';
    }
    return '';
  }

  save(): void {
    this.submitted.set(true);
    if (!this.canSave() || this.saving()) {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.uiService.error('Please fix the highlighted fields.');
      return;
    }

    const raw = this.form.getRawValue();
    const lines: PurchaseOrderLinePayload[] = this.linesArray.controls.map(
      (line) => {
        const entry: PurchaseOrderLinePayload = {
          product: String(line.controls['product'].value),
          variant: line.controls['variant'].value
            ? String(line.controls['variant'].value)
            : null,
          quantity: Math.max(1, Math.round(Number(line.controls['quantity'].value))),
        };
        if (this.canSeeCost()) {
          entry.expectedUnitPrice = Math.max(
            0,
            Math.round(Number(line.controls['expectedUnitPrice'].value) || 0),
          );
        }
        return entry;
      },
    );

    const payload: SavePurchaseOrderPayload = {
      date: raw.date || undefined,
      supplier: String(raw.supplier),
      expectedDate: raw.expectedDate ? raw.expectedDate : null,
      lines,
      note: raw.note?.trim() ?? '',
    };

    this.saving.set(true);
    const request$ = this.isEditMode()
      ? this.purchaseOrderService.updatePurchaseOrder(this.orderId(), payload)
      : this.purchaseOrderService.createPurchaseOrder(payload);

    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success && res.data) {
          this.uiService.success(
            res.message ||
              (this.isEditMode()
                ? 'Purchase order updated'
                : 'Purchase order created'),
          );
          void this.router.navigate(['/purchase/orders', res.data._id]);
        } else {
          this.uiService.error(
            res.message || 'Could not save purchase order',
          );
        }
      },
      error: (err) => {
        this.saving.set(false);
        const msg =
          err?.error?.message ||
          'Failed to save purchase order. Please try again.';
        this.uiService.error(
          Array.isArray(msg) ? msg.join(', ') : String(msg),
        );
      },
    });
  }

  goBack(): void {
    if (this.isEditMode()) {
      void this.router.navigate(['/purchase/orders', this.orderId()]);
    } else {
      void this.router.navigate(['/purchase/orders']);
    }
  }

  private loadLookups(orderId: string): void {
    this.loading.set(true);
    forkJoin({
      suppliers: this.supplierService.getAllSuppliers({ page: 1, pageSize: 200 }),
      products: this.productService.getAllProducts({ page: 1, pageSize: 200 }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ suppliers, products }) => {
          if (suppliers.success && Array.isArray(suppliers.data)) {
            this.suppliers.set(suppliers.data);
          }
          if (products.success && Array.isArray(products.data)) {
            this.products.set(products.data);
          }

          if (orderId) {
            this.loadExistingOrder(orderId);
          } else {
            this.loading.set(false);
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Failed to load suppliers or products');
        },
      });
  }

  private loadExistingOrder(id: string): void {
    this.purchaseOrderService
      .getPurchaseOrderById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (!res.success || !res.data) {
            this.uiService.error('Purchase order not found');
            void this.router.navigate(['/purchase/orders']);
            return;
          }

          const order = res.data;
          if (order.status !== 'open') {
            this.uiService.info('Only open purchase orders can be edited.');
            void this.router.navigate(['/purchase/orders', order._id]);
            return;
          }

          this.existingOrder.set(order);
          const supplierId =
            typeof order.supplier === 'string'
              ? order.supplier
              : (order.supplier?._id ?? '');

          this.form.patchValue({
            date: this.toIsoDate(order.date),
            supplier: supplierId,
            expectedDate: order.expectedDate
              ? this.toIsoDate(order.expectedDate)
              : '',
            note: order.note ?? '',
          });

          this.linesArray.clear();
          const lines = order.lines || [];
          if (lines.length === 0) {
            this.linesArray.push(this.createLineGroup());
          } else {
            for (const line of lines) {
              const productId =
                typeof line.product === 'string'
                  ? line.product
                  : (line.product?._id ?? '');
              const variantId =
                typeof line.variant === 'string'
                  ? line.variant
                  : (line.variant?._id ?? '');

              if (productId) {
                this.ensureVariantsLoaded(productId);
              }

              this.linesArray.push(
                this.createLineGroup({
                  product: productId,
                  variant: variantId,
                  quantity: line.quantity,
                  expectedUnitPrice: line.expectedUnitPrice ?? 0,
                }),
              );
            }
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Failed to load purchase order');
          void this.router.navigate(['/purchase/orders']);
        },
      });
  }

  private ensureVariantsLoaded(productId: string): void {
    if (
      this.variantsByProduct()[productId] !== undefined ||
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
          this.variantsByProduct.update((prev) => ({
            ...prev,
            [productId]: res.success && Array.isArray(res.data) ? res.data : [],
          }));
        },
        error: () => {
          this.loadingVariantsFor.update((prev) => ({
            ...prev,
            [productId]: false,
          }));
          this.variantsByProduct.update((prev) => ({
            ...prev,
            [productId]: [],
          }));
        },
      });
  }

  private todayIso(): string {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  private toIsoDate(value: string): string {
    if (!value) {
      return '';
    }
    return value.slice(0, 10);
  }
}
