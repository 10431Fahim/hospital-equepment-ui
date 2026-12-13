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
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import {
  ArrowLeft,
  LucideAngularModule,
  Plus,
  Save,
  Trash2,
} from 'lucide-angular';
import { forkJoin } from 'rxjs';
import { AttachmentItem } from '../../../interfaces/common/attachment.interface';
import { ProductItem } from '../../../interfaces/common/product.interface';
import { PurchaseOrderItem } from '../../../interfaces/common/purchase-order.interface';
import {
  CostAllocationMethod,
  CreatePurchaseReceiptPayload,
  ExtraCostPaidTo,
  ExtraCostType,
  PurchaseReceiptExtraCostPayload,
  PurchaseReceiptItem,
  PurchaseReceiptLinePayload,
  UpdatePurchaseReceiptPayload,
} from '../../../interfaces/common/purchase-receipt.interface';
import { WarehouseItem } from '../../../interfaces/common/setup.interface';
import { SupplierItem } from '../../../interfaces/common/supplier.interface';
import { ProductService } from '../../../services/common/product.service';
import { PurchaseOrderService } from '../../../services/common/purchase-order.service';
import { PurchaseReceiptService } from '../../../services/common/purchase-receipt.service';
import { SetupService } from '../../../services/common/setup.service';
import { SupplierService } from '../../../services/common/supplier.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  ButtonComponent,
  ConfirmDialogComponent,
  DateInputComponent,
  FileUploadComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';
import { ExtraCostEditorComponent } from '../extra-cost-editor/extra-cost-editor.component';
import { LotLineEditorComponent } from '../lot-line-editor/lot-line-editor.component';
import {
  CostAllocationLineResult,
  allocateExtraCostsPreview,
  buildExtraCostsPayload,
  createExtraCostFormGroup,
} from '../purchase-receipt.utils';

@Component({
  selector: 'app-purchase-receipt-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DateInputComponent,
    FileUploadComponent,
    ExtraCostEditorComponent,
    LotLineEditorComponent,
    TakaPipe,
  ],
  templateUrl: './purchase-receipt-form.component.html',
  styleUrl: './purchase-receipt-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseReceiptFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly purchaseReceiptService = inject(PurchaseReceiptService);
  private readonly purchaseOrderService = inject(PurchaseOrderService);
  private readonly supplierService = inject(SupplierService);
  private readonly productService = inject(ProductService);
  private readonly setupService = inject(SetupService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PlusIcon = Plus;
  readonly SaveIcon = Save;
  readonly Trash2Icon = Trash2;

  readonly receiptId = signal<string>('');
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly existingReceipt = signal<PurchaseReceiptItem | null>(null);
  readonly suppliers = signal<SupplierItem[]>([]);
  readonly warehouses = signal<WarehouseItem[]>([]);
  readonly products = signal<ProductItem[]>([]);
  readonly purchaseOrders = signal<PurchaseOrderItem[]>([]);
  readonly uploadedAttachments = signal<AttachmentItem[]>([]);
  readonly summaryTick = signal(0);

  readonly isEditMode = computed(() => Boolean(this.receiptId()));
  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());
  readonly canSave = computed(() =>
    this.isEditMode()
      ? this.permissionService.can('purchaseReceipts', 'edit')
      : this.permissionService.can('purchaseReceipts', 'create'),
  );

  readonly extraCostTypeOptions: SelectOption<ExtraCostType>[] = [
    { label: 'Freight', value: 'freight' },
    { label: 'Customs / duty', value: 'customs' },
    { label: 'Clearing', value: 'clearing' },
    { label: 'Bank charge', value: 'bank-charge' },
    { label: 'Other', value: 'other' },
  ];

  readonly paidToOptions: SelectOption<ExtraCostPaidTo>[] = [
    { label: 'Other party', value: 'other' },
    { label: 'Supplier', value: 'supplier' },
  ];

  readonly allocationMethodOptions: SelectOption<CostAllocationMethod>[] = [
    { label: 'Share by value (line amount)', value: 'value' },
    { label: 'Share by quantity', value: 'quantity' },
  ];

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

  readonly warehouseOptions = computed<SelectOption<string>[]>(() => {
    const selectedId = this.form.controls.warehouse.value;
    return this.warehouses()
      .filter((w) => w.isActive || w._id === selectedId)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((w) => ({
        label: w.isDefault ? `${w.name} (Default)` : w.name,
        value: w._id,
      }));
  });

  readonly purchaseOrderOptions = computed<SelectOption<string>[]>(() => {
    this.summaryTick();
    const supplierId = this.form.controls.supplier.value;
    const selectedPoId = this.form.controls.purchaseOrder.value;
    return this.purchaseOrders()
      .filter((po) => {
        if (po._id === selectedPoId) {
          return true;
        }
        if (po.status !== 'open' && po.status !== 'partly-received') {
          return false;
        }
        if (supplierId) {
          const poSupplierId =
            typeof po.supplier === 'object' && po.supplier !== null
              ? po.supplier._id
              : po.supplier;
          return poSupplierId === supplierId;
        }
        return true;
      })
      .map((po) => {
        const supName =
          typeof po.supplier === 'object' && po.supplier !== null
            ? po.supplier.name
            : '';
        return {
          label: supName ? `${po.orderNo} — ${supName}` : po.orderNo,
          value: po._id,
        };
      });
  });

  readonly form = this.fb.group({
    supplier: ['', [Validators.required]],
    supplierInvoiceNo: ['', [Validators.required]],
    date: [this.todayIso(), [Validators.required]],
    warehouse: ['', [Validators.required]],
    purchaseOrder: [''],
    allocationMethod: ['value' as CostAllocationMethod],
    note: [''],
    lines: this.fb.array<FormGroup>([this.createLineGroup()]),
    extraCosts: this.fb.array<FormGroup>([]),
  });

  readonly lineAllocations = computed<CostAllocationLineResult[]>(() => {
    this.summaryTick();
    const lineInputs = this.linesArray.controls.map((line) => ({
      quantity: Number(line.controls['quantity'].value) || 0,
      unitPrice: Number(line.controls['unitPrice'].value) || 0,
    }));
    const method =
      (this.form.controls.allocationMethod.value as CostAllocationMethod) ||
      'value';
    return allocateExtraCostsPreview(
      lineInputs,
      this.extraCostTotal(),
      method,
    );
  });

  readonly totalQuantity = computed(() => {
    this.summaryTick();
    return this.linesArray.controls.reduce(
      (sum, line) => sum + (Number(line.controls['quantity'].value) || 0),
      0,
    );
  });

  readonly invoiceTotal = computed(() => {
    this.summaryTick();
    return this.linesArray.controls.reduce(
      (sum, line) =>
        sum +
        (Number(line.controls['quantity'].value) || 0) *
          (Number(line.controls['unitPrice'].value) || 0),
      0,
    );
  });

  readonly extraCostTotal = computed(() => {
    this.summaryTick();
    return this.extraCostsArray.controls.reduce(
      (sum, row) => sum + (Number(row.controls['amount'].value) || 0),
      0,
    );
  });

  readonly supplierExtraCostTotal = computed(() => {
    this.summaryTick();
    return this.extraCostsArray.controls.reduce((sum, row) => {
      if (row.controls['extraCostPaidTo'].value === 'supplier') {
        return sum + (Number(row.controls['amount'].value) || 0);
      }
      return sum;
    }, 0);
  });

  readonly payableToSupplier = computed(
    () => this.invoiceTotal() + this.supplierExtraCostTotal(),
  );

  get linesArray(): FormArray<FormGroup> {
    return this.form.controls.lines;
  }

  get extraCostsArray(): FormArray<FormGroup> {
    return this.form.controls.extraCosts;
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.receiptId.set(id);
    this.loadLookups(id);
  }

  createLineGroup(initial?: {
    product?: string;
    variant?: string;
    lotNumber?: string;
    lotFields?: Record<string, unknown>;
    quantity?: number;
    unitPrice?: number;
    confirmAddToExistingLot?: boolean;
  }): FormGroup {
    const lotFieldsGroup = this.fb.group({});
    if (initial?.lotFields) {
      for (const [key, val] of Object.entries(initial.lotFields)) {
        lotFieldsGroup.addControl(key, this.fb.control(val ?? ''));
      }
    }

    return this.fb.group({
      product: [initial?.product ?? '', [Validators.required]],
      variant: [initial?.variant ?? ''],
      lotNumber: [initial?.lotNumber ?? '', [Validators.required]],
      lotFields: lotFieldsGroup,
      quantity: [
        initial?.quantity ?? 1,
        [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)],
      ],
      unitPrice: [
        initial?.unitPrice ?? 0,
        [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)],
      ],
      confirmAddToExistingLot: [Boolean(initial?.confirmAddToExistingLot)],
    });
  }

  createExtraCostGroup(initial?: {
    type?: ExtraCostType;
    label?: string;
    amount?: number;
    extraCostPaidTo?: ExtraCostPaidTo;
  }): FormGroup {
    return createExtraCostFormGroup(this.fb, initial);
  }

  addLine(): void {
    this.linesArray.push(this.createLineGroup());
    this.bumpSummary();
  }

  duplicateLine(index: number): void {
    const source = this.linesArray.at(index);
    if (!source) {
      return;
    }
    const raw = source.getRawValue();
    this.linesArray.insert(
      index + 1,
      this.createLineGroup({
        product: raw.product,
        variant: raw.variant,
        lotNumber: '',
        lotFields: raw.lotFields,
        quantity: 1,
        unitPrice: raw.unitPrice,
      }),
    );
    this.bumpSummary();
  }

  removeLine(index: number): void {
    if (this.linesArray.length <= 1) {
      return;
    }
    this.linesArray.removeAt(index);
    this.bumpSummary();
  }

  addExtraCost(): void {
    this.extraCostsArray.push(this.createExtraCostGroup());
    this.bumpSummary();
  }

  removeExtraCost(index: number): void {
    this.extraCostsArray.removeAt(index);
    this.bumpSummary();
  }

  onSupplierChange(): void {
    this.bumpSummary();
  }

  onPurchaseOrderChange(poId: string): void {
    if (!poId) {
      this.bumpSummary();
      return;
    }
    const po = this.purchaseOrders().find((p) => p._id === poId);
    if (!po) {
      return;
    }

    const poSupplierId =
      typeof po.supplier === 'object' && po.supplier !== null
        ? po.supplier._id
        : String(po.supplier ?? '');
    if (poSupplierId && !this.form.controls.supplier.value) {
      this.form.controls.supplier.setValue(poSupplierId);
    }

    if (po.lines && po.lines.length > 0) {
      this.linesArray.clear();
      for (const line of po.lines) {
        const productId =
          typeof line.product === 'object' && line.product !== null
            ? line.product._id
            : String(line.product ?? '');
        const variantId =
          typeof line.variant === 'object' && line.variant !== null
            ? line.variant._id
            : String(line.variant ?? '');
        const remainingQty = Math.max(
          1,
          (line.quantity || 1) - (line.receivedQuantity || 0),
        );
        this.linesArray.push(
          this.createLineGroup({
            product: productId,
            variant: variantId,
            quantity: remainingQty,
            unitPrice: line.expectedUnitPrice ?? 0,
          }),
        );
      }
    }
    this.bumpSummary();
  }

  onAttachmentsChange(items: AttachmentItem[]): void {
    this.uploadedAttachments.set(items);
  }

  bumpSummary(): void {
    this.summaryTick.update((v) => v + 1);
  }

  headerError(
    controlName: 'supplier' | 'supplierInvoiceNo' | 'date' | 'warehouse',
  ): string {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || (!ctrl.touched && !this.submitted())) {
      return '';
    }
    if (ctrl.errors['required']) {
      return 'Required';
    }
    return 'Invalid';
  }

  extraCostError(row: FormGroup, controlName: 'type' | 'amount'): string {
    const ctrl = row.controls[controlName];
    if (!ctrl || !ctrl.errors || (!ctrl.touched && !this.submitted())) {
      return '';
    }
    if (ctrl.errors['required']) {
      return 'Required';
    }
    if (ctrl.errors['min']) {
      return 'Min 0';
    }
    if (ctrl.errors['pattern']) {
      return 'Whole number';
    }
    return 'Invalid';
  }

  goBack(): void {
    if (this.isEditMode()) {
      void this.router.navigate(['/purchase/receipts', this.receiptId()]);
    } else {
      void this.router.navigate(['/purchase/receipts']);
    }
  }

  save(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();

    if (this.form.invalid || this.saving() || !this.canSave()) {
      this.uiService.error('Please fix the highlighted fields');
      return;
    }

    if (!this.isEditMode()) {
      const inReceiptDuplicates = this.findInReceiptDuplicateLots();
      if (inReceiptDuplicates.length > 0) {
        this.confirmDuplicateLots(
          inReceiptDuplicates,
          `Lot number(s) ${inReceiptDuplicates.join(', ')} appear on multiple lines for the same product and size. Add them together into the same lot?`,
          () => this.submitCreate(),
        );
        return;
      }
      this.submitCreate();
    } else {
      this.submitUpdate();
    }
  }

  private submitCreate(): void {
    const raw = this.form.getRawValue();
    const lines: PurchaseReceiptLinePayload[] = this.linesArray.controls.map(
      (ctrl) => {
        const val = ctrl.getRawValue();
        const cleanedLotFields = this.cleanLotFields(val.lotFields || {});
        return {
          product: val.product,
          variant: val.variant || null,
          lotNumber: String(val.lotNumber ?? ''),
          ...(Object.keys(cleanedLotFields).length > 0
            ? { lotFields: cleanedLotFields }
            : {}),
          quantity: Number(val.quantity),
          unitPrice: Number(val.unitPrice),
          ...(val.confirmAddToExistingLot
            ? { confirmAddToExistingLot: true }
            : {}),
        };
      },
    );

    const payload: CreatePurchaseReceiptPayload = {
      supplier: raw.supplier || '',
      supplierInvoiceNo: (raw.supplierInvoiceNo || '').trim(),
      date: raw.date || undefined,
      warehouse: raw.warehouse || '',
      purchaseOrder: raw.purchaseOrder || null,
      invoiceAttachments: this.uploadedAttachments()
        .map((a) => a._id)
        .filter((id): id is string => Boolean(id)),
      lines,
      extraCosts: this.buildExtraCostsPayload(),
      allocationMethod:
        (raw.allocationMethod as CostAllocationMethod) || 'value',
      note: (raw.note || '').trim(),
    };

    this.saving.set(true);
    this.purchaseReceiptService
      .createPurchaseReceipt(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success && res.data?._id) {
            this.uiService.success(
              res.message || 'Purchase receipt saved',
            );
            void this.router.navigate(['/purchase/receipts', res.data._id]);
          } else {
            this.uiService.error(
              res.message || 'Could not save purchase receipt',
            );
          }
        },
        error: (err) => {
          this.saving.set(false);
          const msg: string =
            err?.error?.message ||
            'Failed to save purchase receipt. Please try again.';
          const dupLots = this.parseDuplicateLotMessage(msg);
          if (dupLots.length > 0) {
            this.confirmDuplicateLots(
              dupLots,
              `Existing lot(s) found for lot number(s): ${dupLots.join(', ')}. Do you want to add this stock to the existing lot(s)?`,
              () => this.submitCreate(),
            );
            return;
          }
          this.uiService.error(msg);
        },
      });
  }

  private submitUpdate(): void {
    const raw = this.form.getRawValue();
    const payload: UpdatePurchaseReceiptPayload = {
      date: raw.date || undefined,
      supplierInvoiceNo: (raw.supplierInvoiceNo || '').trim(),
      invoiceAttachments: this.uploadedAttachments()
        .map((a) => a._id)
        .filter((id): id is string => Boolean(id)),
      extraCosts: this.buildExtraCostsPayload(),
      allocationMethod:
        (raw.allocationMethod as CostAllocationMethod) || 'value',
      note: (raw.note || '').trim(),
    };

    this.saving.set(true);
    this.purchaseReceiptService
      .updatePurchaseReceipt(this.receiptId(), payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success && res.data?._id) {
            this.uiService.success(
              res.message || 'Purchase receipt updated',
            );
            void this.router.navigate(['/purchase/receipts', res.data._id]);
          } else {
            this.uiService.error(
              res.message || 'Could not update purchase receipt',
            );
          }
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message ||
              'Failed to update purchase receipt. Please try again.',
          );
        },
      });
  }

  private buildExtraCostsPayload(): PurchaseReceiptExtraCostPayload[] {
    return buildExtraCostsPayload(this.extraCostsArray);
  }

  private cleanLotFields(
    raw: Record<string, unknown>,
  ): Record<string, unknown> {
    const cleaned: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(raw)) {
      if (val !== undefined && val !== null && val !== '') {
        cleaned[key] = val;
      }
    }
    return cleaned;
  }

  private findInReceiptDuplicateLots(): string[] {
    const seen = new Map<string, number>();
    const dups: string[] = [];
    for (let i = 0; i < this.linesArray.length; i++) {
      const line = this.linesArray.at(i);
      const product = String(line.controls['product'].value ?? '').trim();
      const variant = String(line.controls['variant'].value ?? '').trim();
      const lotNumber = String(line.controls['lotNumber'].value ?? '');
      const confirmed = Boolean(
        line.controls['confirmAddToExistingLot'].value,
      );
      if (!product || !lotNumber) {
        continue;
      }
      const key = `${product}::${variant}::${lotNumber}`;
      if (seen.has(key) && !confirmed && !dups.includes(lotNumber)) {
        dups.push(lotNumber);
      }
      seen.set(key, i);
    }
    return dups;
  }

  private parseDuplicateLotMessage(message: string): string[] {
    const match = message.match(
      /Duplicate lot number\(s\) already exist:\s*([^.]+)\./i,
    );
    if (!match?.[1]) {
      return [];
    }
    return match[1]
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }

  private confirmDuplicateLots(
    lotNumbers: string[],
    message: string,
    onConfirm: () => void,
  ): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Duplicate lot number',
        message,
        confirmLabel: 'Yes, add to existing lot',
        cancelLabel: 'Review lines',
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((confirmed: boolean | undefined) => {
        if (!confirmed) {
          return;
        }
        for (const line of this.linesArray.controls) {
          const lotNumber = String(line.controls['lotNumber'].value ?? '');
          if (lotNumbers.includes(lotNumber)) {
            line.controls['confirmAddToExistingLot'].setValue(true);
          }
        }
        onConfirm();
      });
  }

  private loadLookups(receiptId: string): void {
    this.loading.set(true);
    forkJoin({
      suppliers: this.supplierService.getAllSuppliers({
        page: 1,
        pageSize: 200,
      }),
      warehouses: this.setupService.getWarehouses({ page: 1, pageSize: 100 }),
      products: this.productService.getAllProducts({ page: 1, pageSize: 200 }),
      purchaseOrders: this.purchaseOrderService.getAllPurchaseOrders({
        page: 1,
        pageSize: 200,
      }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ suppliers, warehouses, products, purchaseOrders }) => {
          this.suppliers.set(suppliers.data ?? []);
          const whList = warehouses.data ?? [];
          this.warehouses.set(whList);
          this.products.set(products.data ?? []);
          this.purchaseOrders.set(purchaseOrders.data ?? []);

          if (!receiptId) {
            const defaultWh =
              whList.find((w) => w.isActive && w.isDefault) ??
              whList.find((w) => w.isActive);
            if (defaultWh && !this.form.controls.warehouse.value) {
              this.form.controls.warehouse.setValue(defaultWh._id);
            }
            this.loading.set(false);
            return;
          }

          this.loadExistingReceipt(receiptId);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Failed to load suppliers, warehouses, or products');
        },
      });
  }

  private loadExistingReceipt(id: string): void {
    this.purchaseReceiptService
      .getPurchaseReceiptById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          const pr = res.data;
          if (!res.success || !pr) {
            this.uiService.error(res.message || 'Purchase receipt not found');
            void this.router.navigate(['/purchase/receipts']);
            return;
          }
          if (pr.status === 'cancelled') {
            this.uiService.info('Cancelled purchase receipts cannot be edited');
            void this.router.navigate(['/purchase/receipts', pr._id]);
            return;
          }
          this.existingReceipt.set(pr);
          this.patchForm(pr);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load purchase receipt');
          void this.router.navigate(['/purchase/receipts']);
        },
      });
  }

  private patchForm(pr: PurchaseReceiptItem): void {
    const supplierId =
      typeof pr.supplier === 'object' && pr.supplier !== null
        ? pr.supplier._id
        : String(pr.supplier ?? '');
    const warehouseId =
      typeof pr.warehouse === 'object' && pr.warehouse !== null
        ? pr.warehouse._id
        : String(pr.warehouse ?? '');
    const poId =
      typeof pr.purchaseOrder === 'object' && pr.purchaseOrder !== null
        ? pr.purchaseOrder._id
        : String(pr.purchaseOrder ?? '');

    this.form.patchValue({
      supplier: supplierId,
      supplierInvoiceNo: pr.supplierInvoiceNo || '',
      date: this.toIsoDate(pr.date),
      warehouse: warehouseId,
      purchaseOrder: poId,
      allocationMethod: pr.allocationMethod || 'value',
      note: pr.note || '',
    });

    const attachments = (pr.invoiceAttachments || []).filter(
      (a): a is AttachmentItem => typeof a === 'object' && a !== null,
    );
    this.uploadedAttachments.set(attachments);

    this.linesArray.clear();
    for (const line of pr.lines || []) {
      const productId =
        typeof line.product === 'object' && line.product !== null
          ? line.product._id
          : String(line.product ?? '');
      const variantId =
        typeof line.variant === 'object' && line.variant !== null
          ? line.variant._id
          : String(line.variant ?? '');
      this.linesArray.push(
        this.createLineGroup({
          product: productId,
          variant: variantId,
          lotNumber: line.lotNumber,
          lotFields: this.normalizeLotFieldsForForm(line.lotFields),
          quantity: line.quantity,
          unitPrice: line.unitPrice ?? 0,
          confirmAddToExistingLot: line.confirmAddToExistingLot,
        }),
      );
    }
    if (this.linesArray.length === 0) {
      this.linesArray.push(this.createLineGroup());
    }

    this.extraCostsArray.clear();
    for (const ec of pr.extraCosts || []) {
      this.extraCostsArray.push(
        this.createExtraCostGroup({
          type: ec.type,
          label: ec.label || '',
          amount: ec.amount,
          extraCostPaidTo: ec.extraCostPaidTo,
        }),
      );
    }

    this.bumpSummary();
  }

  private normalizeLotFieldsForForm(
    lotFields?: Record<string, unknown>,
  ): Record<string, unknown> {
    if (!lotFields) {
      return {};
    }
    const normalized: Record<string, unknown> = { ...lotFields };
    for (const dateKey of ['expiryDate', 'manufacturingDate']) {
      if (typeof normalized[dateKey] === 'string' && normalized[dateKey]) {
        normalized[dateKey] = String(normalized[dateKey]).slice(0, 10);
      }
    }
    return normalized;
  }

  private todayIso(): string {
    return new Date().toISOString().slice(0, 10);
  }

  private toIsoDate(value?: string | null): string {
    if (!value) {
      return this.todayIso();
    }
    return String(value).slice(0, 10);
  }
}
