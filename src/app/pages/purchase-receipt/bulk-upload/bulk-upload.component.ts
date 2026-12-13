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
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  FileSpreadsheet,
  LucideAngularModule,
  Trash2,
  Upload,
} from 'lucide-angular';
import { forkJoin } from 'rxjs';
import { AttachmentItem } from '../../../interfaces/common/attachment.interface';
import {
  BulkLotConfirmRowPayload,
  BulkLotPreviewRow,
  BulkLotRowStatus,
  ConfirmBulkLotUploadPayload,
} from '../../../interfaces/common/bulk-lot-upload.interface';
import { CategoryItem } from '../../../interfaces/common/category.interface';
import { LotFieldConfig } from '../../../interfaces/common/lot-field-setting.interface';
import {
  ProductItem,
  ProductVariantItem,
} from '../../../interfaces/common/product.interface';
import { CostAllocationMethod } from '../../../interfaces/common/purchase-receipt.interface';
import { WarehouseItem } from '../../../interfaces/common/setup.interface';
import { SupplierItem } from '../../../interfaces/common/supplier.interface';
import { BulkLotUploadService } from '../../../services/common/bulk-lot-upload.service';
import { CategoryService } from '../../../services/common/category.service';
import { LotFieldSettingService } from '../../../services/common/lot-field-setting.service';
import { ProductService } from '../../../services/common/product.service';
import { SetupService } from '../../../services/common/setup.service';
import { SupplierService } from '../../../services/common/supplier.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  BadgeTone,
  ButtonComponent,
  DateInputComponent,
  EmptyStateComponent,
  FileUploadComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';
import { ExtraCostEditorComponent } from '../extra-cost-editor/extra-cost-editor.component';
import { buildExtraCostsPayload } from '../purchase-receipt.utils';

export type BulkUploadStep = 1 | 2 | 3;

export interface BulkLotEditableRow extends BulkLotPreviewRow {
  localId: number;
  backendWarnings: string[];
  originalLotNumber: string;
  hasExpiredWarning: boolean;
  hasExistingLotWarning: boolean;
  allowExpired?: boolean;
}

@Component({
  selector: 'app-bulk-upload',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    BadgeComponent,
    InputComponent,
    SelectComponent,
    DateInputComponent,
    FileUploadComponent,
    EmptyStateComponent,
    ExtraCostEditorComponent,
    TakaPipe,
  ],
  templateUrl: './bulk-upload.component.html',
  styleUrl: './bulk-upload.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BulkUploadComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly bulkLotUploadService = inject(BulkLotUploadService);
  private readonly supplierService = inject(SupplierService);
  private readonly setupService = inject(SetupService);
  private readonly categoryService = inject(CategoryService);
  private readonly lotFieldSettingService = inject(LotFieldSettingService);
  private readonly productService = inject(ProductService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly ArrowRightIcon = ArrowRight;
  readonly CheckIcon = Check;
  readonly DownloadIcon = Download;
  readonly FileSpreadsheetIcon = FileSpreadsheet;
  readonly Trash2Icon = Trash2;
  readonly UploadIcon = Upload;

  readonly currentStep = signal<BulkUploadStep>(1);
  readonly loadingMaster = signal(false);
  readonly downloadingTemplate = signal(false);
  readonly uploadingPreview = signal(false);
  readonly saving = signal(false);
  readonly step1Submitted = signal(false);
  readonly step3Submitted = signal(false);
  readonly summaryTick = signal(0);

  readonly suppliers = signal<SupplierItem[]>([]);
  readonly warehouses = signal<WarehouseItem[]>([]);
  readonly categories = signal<CategoryItem[]>([]);
  readonly products = signal<ProductItem[]>([]);
  readonly variantsByProduct = signal<Record<string, ProductVariantItem[]>>({});
  readonly lotFields = signal<LotFieldConfig[]>([]);
  readonly uploadedAttachments = signal<AttachmentItem[]>([]);

  readonly selectedFileName = signal<string>('');
  readonly rows = signal<BulkLotEditableRow[]>([]);
  private nextLocalId = 1;

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());

  readonly setupForm = this.fb.group({
    date: [this.todayIso(), [Validators.required]],
    supplier: ['', [Validators.required]],
    supplierInvoiceNo: ['', [Validators.required]],
    warehouse: ['', [Validators.required]],
    categoryId: ['', [Validators.required]],
    note: [''],
  });

  readonly receiptForm = this.fb.group({
    allocationMethod: ['value' as CostAllocationMethod],
    extraCosts: this.fb.array<FormGroup>([]),
    expiredLotOverrideReason: [''],
  });

  readonly supplierOptions = computed<SelectOption<string>[]>(() =>
    this.suppliers()
      .filter((s) => s.isActive)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((s) => ({ label: s.name, value: s._id })),
  );

  readonly warehouseOptions = computed<SelectOption<string>[]>(() =>
    this.warehouses()
      .filter((w) => w.isActive)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((w) => ({
        label: w.isDefault ? `${w.name} (Default)` : w.name,
        value: w._id,
      })),
  );

  readonly categoryOptions = computed<SelectOption<string>[]>(() =>
    this.categories()
      .filter((c) => c.isActive)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((c) => ({ label: c.name, value: c._id })),
  );

  readonly enabledLotFields = computed<LotFieldConfig[]>(() =>
    this.lotFields().filter((f) => f.enabled && f.isActive !== false),
  );

  readonly rowCounts = computed(() => {
    const list = this.rows();
    let ok = 0;
    let warning = 0;
    let error = 0;
    for (const row of list) {
      if (row.status === 'error') {
        error++;
      } else if (row.status === 'warning') {
        warning++;
      } else {
        ok++;
      }
    }
    return {
      total: list.length,
      ok,
      warning,
      error,
    };
  });

  readonly hasErrors = computed(() => this.rowCounts().error > 0);
  readonly hasExpiredWarnings = computed(() =>
    this.rows().some((r) => r.hasExpiredWarning),
  );

  readonly totalQuantity = computed(() =>
    this.rows().reduce((sum, r) => sum + Math.max(0, Number(r.quantity) || 0), 0),
  );

  readonly invoiceTotal = computed(() =>
    this.rows().reduce((sum, r) => {
      const qty = Math.max(0, Number(r.quantity) || 0);
      const price = Math.max(0, Number(r.unitPrice) || 0);
      return sum + qty * price;
    }, 0),
  );

  readonly extraCostTotal = computed(() => {
    this.summaryTick();
    const arr = this.receiptForm.controls.extraCosts as FormArray<FormGroup>;
    return arr.controls.reduce(
      (sum, row) => sum + Math.max(0, Number(row.controls['amount'].value) || 0),
      0,
    );
  });

  readonly supplierExtraCostTotal = computed(() => {
    this.summaryTick();
    const arr = this.receiptForm.controls.extraCosts as FormArray<FormGroup>;
    return arr.controls.reduce((sum, row) => {
      if (row.controls['extraCostPaidTo'].value === 'supplier') {
        return sum + Math.max(0, Number(row.controls['amount'].value) || 0);
      }
      return sum;
    }, 0);
  });

  readonly payableToSupplier = computed(
    () => this.invoiceTotal() + this.supplierExtraCostTotal(),
  );

  readonly canConfirm = computed(
    () =>
      this.rows().length > 0 &&
      !this.hasErrors() &&
      this.setupForm.valid &&
      !this.saving(),
  );

  readonly stepProgressLabel = computed(() => {
    switch (this.currentStep()) {
      case 1:
        return 'Step 1 of 3: Receipt setup and template';
      case 2:
        return 'Step 2 of 3: Upload Excel and fix row errors';
      case 3:
        return 'Step 3 of 3: Extra costs and confirm receipt';
    }
  });

  ngOnInit(): void {
    this.loadMasterData();
  }

  private loadMasterData(): void {
    this.loadingMaster.set(true);
    forkJoin({
      suppliers: this.supplierService.getAllSuppliers({ pageSize: 500 }),
      warehouses: this.setupService.getWarehouses({ pageSize: 200 }),
      categories: this.categoryService.getAllCategories({ pageSize: 500 }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.suppliers.set(res.suppliers.data || []);
          const warehouses = res.warehouses.data || [];
          this.warehouses.set(warehouses);
          this.categories.set(res.categories.data || []);

          const defaultWh = warehouses.find((w) => w.isDefault && w.isActive);
          if (defaultWh && !this.setupForm.controls.warehouse.value) {
            this.setupForm.controls.warehouse.setValue(defaultWh._id);
          }
          this.loadingMaster.set(false);
        },
        error: () => {
          this.loadingMaster.set(false);
          this.uiService.error('Could not load suppliers, warehouses, or categories');
        },
      });
  }

  onCategoryChange(categoryId: string): void {
    this.rows.set([]);
    this.selectedFileName.set('');
    this.lotFields.set([]);
    this.products.set([]);

    if (!categoryId) {
      return;
    }

    forkJoin({
      settings: this.lotFieldSettingService.getByCategory(categoryId),
      products: this.productService.getAllProducts({
        category: categoryId,
        isActive: true,
        pageSize: 500,
      }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.lotFields.set(res.settings.data?.fields || []);
          this.products.set(res.products.data || []);
        },
        error: () => {
          this.uiService.error('Could not load lot fields for this category');
        },
      });
  }

  downloadTemplate(): void {
    const categoryId = this.setupForm.controls.categoryId.value;
    if (!categoryId) {
      this.step1Submitted.set(true);
      this.uiService.error('Choose a category first to download its template');
      return;
    }

    this.downloadingTemplate.set(true);
    this.bulkLotUploadService
      .downloadTemplate(categoryId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.downloadingTemplate.set(false);
          const blob = response.body;
          if (!blob) {
            this.uiService.error('Empty template file received');
            return;
          }
          const disposition = response.headers.get('Content-Disposition') || '';
          const match = /filename="?([^"]+)"?/i.exec(disposition);
          const filename = match?.[1] || `lot-template-${categoryId}.xlsx`;

          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = filename;
          link.click();
          URL.revokeObjectURL(url);
        },
        error: (err) => {
          this.downloadingTemplate.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not download Excel template',
          );
        },
      });
  }

  goToStep(step: BulkUploadStep): void {
    if (step > 1) {
      this.step1Submitted.set(true);
      this.setupForm.markAllAsTouched();
      if (this.setupForm.invalid) {
        this.uiService.error(
          'Please select supplier, invoice number, warehouse, and category first',
        );
        return;
      }
    }
    if (step === 3 && this.rows().length === 0) {
      this.uiService.error('Upload an Excel file in Step 2 before continuing');
      return;
    }
    this.currentStep.set(step);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) {
      return;
    }

    const categoryId = this.setupForm.controls.categoryId.value;
    const warehouseId = this.setupForm.controls.warehouse.value || undefined;
    if (!categoryId) {
      this.uiService.error('Select a category in Step 1 first');
      return;
    }

    this.selectedFileName.set(file.name);
    this.uploadingPreview.set(true);

    this.bulkLotUploadService
      .previewUpload(file, categoryId, warehouseId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.uploadingPreview.set(false);
          const previewRows = res.data?.rows || [];
          const editableRows: BulkLotEditableRow[] = previewRows.map((r) =>
            this.toEditableRow(r),
          );
          this.rows.set(this.validateAllRows(editableRows));

          // Preload variants for products found in preview so size selection is available
          const uniqueProductIds = Array.from(
            new Set(
              editableRows
                .map((r) => r.productId)
                .filter((id): id is string => Boolean(id)),
            ),
          );
          for (const pid of uniqueProductIds) {
            this.ensureVariantsLoaded(pid);
          }

          if (previewRows.length === 0) {
            this.uiService.error('The uploaded Excel file has no data rows');
          }
        },
        error: (err) => {
          this.uploadingPreview.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not read the uploaded Excel file',
          );
        },
      });
  }

  private toEditableRow(r: BulkLotPreviewRow): BulkLotEditableRow {
    const messages = r.messages || [];
    const hasExpiredWarning = messages.some((m) =>
      m.toLowerCase().includes('expiry date'),
    );
    const hasExistingLotWarning =
      Boolean(r.confirmAddToExistingLot) ||
      messages.some((m) => m.toLowerCase().includes('already exists'));

    const backendWarnings = messages.filter(
      (m) =>
        m.toLowerCase().includes('expiry date') ||
        m.toLowerCase().includes('already exists'),
    );

    return {
      ...r,
      lotFields: { ...(r.lotFields || {}) },
      sizeValues: { ...(r.sizeValues || {}) },
      localId: this.nextLocalId++,
      backendWarnings,
      originalLotNumber: r.lotNumber || '',
      hasExpiredWarning,
      hasExistingLotWarning,
      allowExpired: hasExpiredWarning ? true : undefined,
    };
  }

  private ensureVariantsLoaded(productId: string): void {
    const current = this.variantsByProduct();
    if (current[productId]) {
      return;
    }
    this.productService
      .getVariantsByProduct(productId, { pageSize: 100 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.variantsByProduct.update((map) => ({
            ...map,
            [productId]: res.data || [],
          }));
        },
      });
  }

  onProductCodeChange(localId: number, value: string): void {
    const trimmed = value.trim();
    const matched = this.products().find(
      (p) => p.code?.toLowerCase() === trimmed.toLowerCase(),
    );

    this.updateRow(localId, (row) => {
      const next: BulkLotEditableRow = {
        ...row,
        productCode: value,
      };
      if (matched) {
        next.productId = matched._id;
        next.productName = matched.name;
        this.ensureVariantsLoaded(matched._id);
      } else if (trimmed !== row.productCode.trim()) {
        next.productId = null;
        next.productName = '';
        next.variantId = null;
      }
      return next;
    });
  }

  onVariantChange(localId: number, variantId: string): void {
    this.updateRow(localId, (row) => {
      const variants = row.productId
        ? this.variantsByProduct()[row.productId] || []
        : [];
      const found = variants.find((v) => v._id === variantId);
      return {
        ...row,
        variantId: variantId || null,
        sizeLabel: found ? found.sizeLabel : row.sizeLabel,
      };
    });
  }

  onLotNumberChange(localId: number, value: string): void {
    this.updateRow(localId, (row) => ({
      ...row,
      lotNumber: value,
    }));
  }

  onQuantityChange(localId: number, value: unknown): void {
    const num = value === '' || value === null ? null : Number(value);
    this.updateRow(localId, (row) => ({
      ...row,
      quantity: num,
    }));
  }

  onUnitPriceChange(localId: number, value: unknown): void {
    const num = value === '' || value === null ? null : Number(value);
    this.updateRow(localId, (row) => ({
      ...row,
      unitPrice: num,
    }));
  }

  onLotFieldChange(localId: number, key: string, value: unknown): void {
    this.updateRow(localId, (row) => ({
      ...row,
      lotFields: {
        ...row.lotFields,
        [key]: value,
      },
    }));
  }

  onConfirmExistingChange(localId: number, checked: boolean): void {
    this.updateRow(localId, (row) => ({
      ...row,
      confirmAddToExistingLot: checked,
    }));
  }

  removeRow(localId: number): void {
    const filtered = this.rows().filter((r) => r.localId !== localId);
    this.rows.set(this.validateAllRows(filtered));
  }

  clearUpload(): void {
    this.rows.set([]);
    this.selectedFileName.set('');
  }

  private updateRow(
    localId: number,
    updater: (row: BulkLotEditableRow) => BulkLotEditableRow,
  ): void {
    const updated = this.rows().map((r) =>
      r.localId === localId ? updater(r) : r,
    );
    this.rows.set(this.validateAllRows(updated));
  }

  private validateAllRows(list: BulkLotEditableRow[]): BulkLotEditableRow[] {
    const seenLots = new Map<string, number>();
    const activeLotFields = this.enabledLotFields();
    const today = this.todayIso();

    return list.map((row, idx) => {
      const errors: string[] = [];
      const warnings: string[] = [];
      const rowNum = row.rowNumber || idx + 1;

      if (!row.productId) {
        errors.push(
          row.productCode.trim()
            ? `Product "${row.productCode.trim()}" not found in this category`
            : 'Product code is required',
        );
      }

      const lotKey = row.lotNumber.trim();
      if (!lotKey) {
        errors.push('Lot number is required');
      } else {
        const compositeKey = `${row.productId || ''}::${row.variantId || ''}::${lotKey}`;
        const firstSeen = seenLots.get(compositeKey);
        if (firstSeen !== undefined) {
          errors.push(
            `Duplicate lot number "${lotKey}" in file (first seen at row ${firstSeen})`,
          );
        } else {
          seenLots.set(compositeKey, rowNum);
        }
      }

      const qty = Number(row.quantity);
      if (
        row.quantity === null ||
        row.quantity === undefined ||
        !Number.isInteger(qty) ||
        qty < 1
      ) {
        errors.push('Quantity must be a whole number of 1 or more');
      }

      const price = Number(row.unitPrice);
      if (
        row.unitPrice === null ||
        row.unitPrice === undefined ||
        !Number.isInteger(price) ||
        price < 0
      ) {
        errors.push('Unit price must be a whole number of 0 or more');
      }

      for (const field of activeLotFields) {
        const val = row.lotFields?.[field.key];
        const isEmpty =
          val === undefined || val === null || String(val).trim() === '';
        if (field.required && isEmpty) {
          errors.push(`${field.label} is required`);
        }
        if (field.key === 'expiryDate' && !isEmpty && String(val) < today) {
          warnings.push(
            `Expiry date ${String(val)} is in the past (Owner override required on confirm)`,
          );
        }
      }

      // Preserve existing-lot warning only if lotNumber hasn't been changed to a new value
      if (
        row.hasExistingLotWarning &&
        lotKey === row.originalLotNumber.trim()
      ) {
        const existingMsg = row.backendWarnings.find((m) =>
          m.toLowerCase().includes('already exists'),
        );
        if (existingMsg && !warnings.includes(existingMsg)) {
          warnings.push(existingMsg);
        }
      }

      const hasExpiredWarning = warnings.some((m) =>
        m.toLowerCase().includes('expiry date'),
      );

      let status: BulkLotRowStatus = 'ok';
      if (errors.length > 0) {
        status = 'error';
      } else if (warnings.length > 0) {
        status = 'warning';
      }

      return {
        ...row,
        hasExpiredWarning,
        allowExpired: hasExpiredWarning ? true : undefined,
        status,
        messages: [...errors, ...warnings],
      };
    });
  }

  getRowStatusTone(status: BulkLotRowStatus): BadgeTone {
    switch (status) {
      case 'ok':
        return 'positive';
      case 'warning':
        return 'warning';
      case 'error':
        return 'danger';
    }
  }

  getRowStatusLabel(status: BulkLotRowStatus): string {
    switch (status) {
      case 'ok':
        return 'Ready';
      case 'warning':
        return 'Warning';
      case 'error':
        return 'Error';
    }
  }

  getVariantOptions(productId: string | null): SelectOption<string>[] {
    if (!productId) {
      return [];
    }
    const list = this.variantsByProduct()[productId] || [];
    return list.map((v) => ({ label: v.sizeLabel, value: v._id }));
  }

  getLotFieldValue(row: BulkLotEditableRow, key: string): string {
    const val = row.lotFields?.[key];
    if (val === undefined || val === null) {
      return '';
    }
    return String(val);
  }

  getLotFieldBoolValue(row: BulkLotEditableRow, key: string): boolean {
    return Boolean(row.lotFields?.[key]);
  }

  onAttachmentsChange(items: AttachmentItem[]): void {
    this.uploadedAttachments.set(items);
  }

  bumpSummary(): void {
    this.summaryTick.update((v) => v + 1);
  }

  setupFieldError(
    name: 'date' | 'supplier' | 'supplierInvoiceNo' | 'warehouse' | 'categoryId',
  ): string {
    const ctrl = this.setupForm.controls[name];
    if (!ctrl || !ctrl.errors || (!ctrl.touched && !this.step1Submitted())) {
      return '';
    }
    if (ctrl.errors['required']) {
      return 'Required';
    }
    return 'Invalid value';
  }

  confirmReceipt(): void {
    this.step1Submitted.set(true);
    this.step3Submitted.set(true);
    this.setupForm.markAllAsTouched();
    this.receiptForm.markAllAsTouched();

    if (this.setupForm.invalid || this.receiptForm.invalid) {
      this.uiService.error('Please fix the highlighted fields');
      return;
    }

    if (this.rows().length === 0) {
      this.uiService.error('Upload at least one lot row before confirming');
      return;
    }

    if (this.hasErrors()) {
      this.uiService.error('Fix all row errors in Step 2 before confirming');
      return;
    }

    const setupRaw = this.setupForm.getRawValue();
    const receiptRaw = this.receiptForm.getRawValue();
    const extraCostsArray = this.receiptForm.controls
      .extraCosts as FormArray<FormGroup>;

    const confirmRows: BulkLotConfirmRowPayload[] = this.rows().map((r) => ({
      rowNumber: r.rowNumber,
      status: r.status,
      product: r.productId as string,
      variant: r.variantId || null,
      lotNumber: r.lotNumber.trim(),
      lotFields: this.cleanLotFields(r.lotFields || {}),
      quantity: Math.round(Number(r.quantity) || 0),
      unitPrice: Math.round(Number(r.unitPrice) || 0),
      confirmAddToExistingLot: r.confirmAddToExistingLot || undefined,
      allowExpired: r.hasExpiredWarning ? true : undefined,
      expiredOverrideReason: r.hasExpiredWarning
        ? String(receiptRaw.expiredLotOverrideReason || '').trim() || undefined
        : undefined,
    }));

    const payload: ConfirmBulkLotUploadPayload = {
      date: setupRaw.date || undefined,
      supplier: setupRaw.supplier!,
      supplierInvoiceNo: String(setupRaw.supplierInvoiceNo || '').trim(),
      invoiceAttachments: this.uploadedAttachments().map((a) => a._id),
      warehouse: setupRaw.warehouse!,
      rows: confirmRows,
      extraCosts: buildExtraCostsPayload(extraCostsArray),
      allocationMethod:
        (receiptRaw.allocationMethod as CostAllocationMethod) || 'value',
      note: String(setupRaw.note || '').trim() || undefined,
      allowExpiredLots: this.hasExpiredWarnings() ? true : undefined,
      expiredLotOverrideReason: this.hasExpiredWarnings()
        ? String(receiptRaw.expiredLotOverrideReason || '').trim() || undefined
        : undefined,
    };

    this.saving.set(true);
    this.bulkLotUploadService
      .confirmUpload(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success) {
            this.uiService.success(
              res.message || 'Purchase receipt created from bulk upload',
            );
            const id = res.data?._id;
            if (id) {
              void this.router.navigate(['/purchase/receipts', id]);
            } else {
              void this.router.navigate(['/purchase/receipts']);
            }
          } else {
            this.uiService.error(
              res.message || 'Could not confirm bulk lot upload',
            );
          }
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message ||
              'Failed to create purchase receipt. Please check your rows and try again.',
          );
        },
      });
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

  goBack(): void {
    void this.router.navigate(['/purchase/receipts']);
  }

  private todayIso(): string {
    return new Date().toISOString().slice(0, 10);
  }
}
