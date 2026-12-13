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
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import {
  ArrowLeft,
  LucideAngularModule,
  Plus,
  Save,
  Trash2,
} from 'lucide-angular';
import {
  AvailableLotItem,
  CreatePurchaseReturnPayload,
  PurchaseReturnLinePayload,
} from '../../../interfaces/common/purchase-return.interface';
import { PurchaseReceiptItem } from '../../../interfaces/common/purchase-receipt.interface';
import { SupplierItem } from '../../../interfaces/common/supplier.interface';
import { PurchaseReceiptService } from '../../../services/common/purchase-receipt.service';
import { PurchaseReturnService } from '../../../services/common/purchase-return.service';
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
import { formatAvailableLotLabel } from '../purchase-return.utils';

@Component({
  selector: 'app-purchase-return-form',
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
  templateUrl: './purchase-return-form.component.html',
  styleUrl: './purchase-return-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseReturnFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly purchaseReturnService = inject(PurchaseReturnService);
  private readonly purchaseReceiptService = inject(PurchaseReceiptService);
  private readonly supplierService = inject(SupplierService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PlusIcon = Plus;
  readonly SaveIcon = Save;
  readonly Trash2Icon = Trash2;

  readonly loadingSuppliers = signal(false);
  readonly loadingReceipts = signal(false);
  readonly loadingLots = signal(false);
  readonly saving = signal(false);
  readonly submitted = signal(false);

  readonly suppliers = signal<SupplierItem[]>([]);
  readonly receipts = signal<PurchaseReceiptItem[]>([]);
  readonly supplierLots = signal<AvailableLotItem[]>([]);
  readonly receiptLotNumbers = signal<Set<string> | null>(null);

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());
  readonly canSave = computed(() =>
    this.permissionService.can('purchaseReturns', 'create'),
  );

  readonly supplierOptions = computed<SelectOption<string>[]>(() =>
    this.suppliers()
      .filter((s) => s.isActive)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((s) => ({
        label: s.name,
        value: s._id,
      })),
  );

  readonly receiptOptions = computed<SelectOption<string>[]>(() =>
    this.receipts().map((r) => ({
      label: r.supplierInvoiceNo
        ? `${r.receiptNo} (${r.supplierInvoiceNo})`
        : r.receiptNo,
      value: r._id,
    })),
  );

  readonly availableLots = computed<AvailableLotItem[]>(() => {
    const lots = this.supplierLots().filter((l) => l.currentQty > 0);
    const filterNumbers = this.receiptLotNumbers();
    if (!filterNumbers) {
      return lots;
    }
    return lots.filter((l) => filterNumbers.has(l.lotNumber));
  });

  readonly form = this.fb.group({
    date: [this.todayIso(), [Validators.required]],
    supplier: ['', [Validators.required]],
    receipt: [''],
    reason: [''],
    lines: this.fb.array<FormGroup>([this.createLineGroup()]),
  });

  get linesArray(): FormArray<FormGroup> {
    return this.form.controls.lines;
  }

  ngOnInit(): void {
    this.loadSuppliers();

    this.form.controls.supplier.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((supplierId) => {
        this.onSupplierChanged(supplierId ?? '');
      });

    this.form.controls.receipt.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((receiptId) => {
        this.onReceiptChanged(receiptId ?? '');
      });
  }

  createLineGroup(): FormGroup {
    const group = this.fb.group({
      lot: ['', [Validators.required]],
      quantity: [
        1,
        [
          Validators.required,
          Validators.min(1),
          Validators.pattern(/^\d+$/),
          (control: AbstractControl) => this.validateLineQuantity(control),
        ],
      ],
      unitCost: [0, [Validators.min(0), Validators.pattern(/^\d+$/)]],
    });

    group.controls.lot.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((lotId) => {
        const lot = this.availableLots().find((l) => l._id === lotId);
        if (lot) {
          const defaultCost = Math.round(
            lot.landedUnitCost ?? lot.unitCost ?? 0,
          );
          group.controls.unitCost.setValue(defaultCost, { emitEvent: false });
          const currentQty = Number(group.controls.quantity.value) || 1;
          if (currentQty > lot.currentQty) {
            group.controls.quantity.setValue(lot.currentQty, {
              emitEvent: false,
            });
          }
        }
        group.controls.quantity.updateValueAndValidity({ emitEvent: false });
      });

    return group;
  }

  getLotOptionsForLine(line: FormGroup): SelectOption<string>[] {
    const currentLotId = line.controls['lot'].value as string;
    const otherSelectedIds = new Set(
      this.linesArray.controls
        .filter((c) => c !== line)
        .map((c) => c.controls['lot'].value as string)
        .filter(Boolean),
    );

    return this.availableLots()
      .filter((lot) => lot._id === currentLotId || !otherSelectedIds.has(lot._id))
      .map((lot) => ({
        label: formatAvailableLotLabel(lot),
        value: lot._id,
      }));
  }

  getSelectedLot(line: FormGroup): AvailableLotItem | undefined {
    const lotId = line.controls['lot'].value as string;
    if (!lotId) {
      return undefined;
    }
    return this.availableLots().find((l) => l._id === lotId);
  }

  getAvailableQty(line: FormGroup): number {
    return this.getSelectedLot(line)?.currentQty ?? 0;
  }

  getLotPlaceholder(): string {
    if (!this.form.controls.supplier.value) {
      return 'Select supplier first';
    }
    if (this.loadingLots()) {
      return 'Loading lots...';
    }
    if (this.availableLots().length === 0) {
      return 'No in-stock lots available';
    }
    return 'Select lot';
  }

  getReceiptPlaceholder(): string {
    if (!this.form.controls.supplier.value) {
      return 'Select supplier first';
    }
    if (this.loadingReceipts()) {
      return 'Loading receipts...';
    }
    return 'Optional: filter by receipt';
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

  getLineTotal(line: FormGroup): number {
    const qty = Number(line.controls['quantity'].value) || 0;
    const cost = Number(line.controls['unitCost'].value) || 0;
    return qty * cost;
  }

  getTotalQuantity(): number {
    return this.linesArray.controls.reduce(
      (sum, line) => sum + (Number(line.controls['quantity'].value) || 0),
      0,
    );
  }

  getTotalValue(): number {
    return this.linesArray.controls.reduce(
      (sum, line) => sum + this.getLineTotal(line),
      0,
    );
  }

  getFieldError(field: 'date' | 'supplier'): string {
    const control = this.form.controls[field];
    if (!this.shouldShowError(control)) {
      return '';
    }
    if (control.hasError('required')) {
      return field === 'date'
        ? 'Return date is required'
        : 'Supplier is required';
    }
    return '';
  }

  getLineError(
    line: FormGroup,
    field: 'lot' | 'quantity' | 'unitCost',
  ): string {
    const control = line.controls[field];
    if (!this.shouldShowError(control)) {
      return '';
    }
    if (control.hasError('required')) {
      if (field === 'lot') {
        return 'Select a lot';
      }
      return 'Required';
    }
    if (control.hasError('min')) {
      return field === 'quantity' ? 'Min 1' : 'Min 0';
    }
    if (control.hasError('exceedsAvailable')) {
      const max = control.getError('exceedsAvailable')?.max ?? 0;
      return `Max ${max}`;
    }
    if (control.hasError('pattern')) {
      return 'Whole number';
    }
    return '';
  }

  save(): void {
    this.submitted.set(true);
    if (this.form.invalid || this.linesArray.length === 0) {
      this.form.markAllAsTouched();
      this.uiService.error('Please fix the highlighted errors before saving');
      return;
    }

    const raw = this.form.getRawValue();
    const lines: PurchaseReturnLinePayload[] = this.linesArray.controls.map(
      (line) => {
        const entry: PurchaseReturnLinePayload = {
          lot: String(line.controls['lot'].value),
          quantity: Number(line.controls['quantity'].value),
        };
        if (this.canSeeCost()) {
          entry.unitCost = Math.round(
            Number(line.controls['unitCost'].value) || 0,
          );
        }
        return entry;
      },
    );

    const payload: CreatePurchaseReturnPayload = {
      date: raw.date || undefined,
      supplier: String(raw.supplier),
      receipt: raw.receipt ? String(raw.receipt) : null,
      reason: raw.reason?.trim() || undefined,
      lines,
    };

    this.saving.set(true);
    this.purchaseReturnService
      .createPurchaseReturn(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success) {
            this.uiService.success(
              res.message || 'Purchase return created successfully',
            );
            void this.router.navigate(['/purchase/returns']);
          } else {
            this.uiService.error(
              res.message || 'Could not create purchase return',
            );
          }
        },
        error: (err) => {
          this.saving.set(false);
          const msg =
            err?.error?.message ||
            'Failed to create purchase return. Please try again.';
          this.uiService.error(Array.isArray(msg) ? msg.join(', ') : msg);
        },
      });
  }

  goBack(): void {
    void this.router.navigate(['/purchase/returns']);
  }

  private validateLineQuantity(
    control: AbstractControl,
  ): ValidationErrors | null {
    const parent = control.parent as FormGroup | null;
    if (!parent) {
      return null;
    }
    const lotId = parent.controls['lot']?.value as string;
    if (!lotId) {
      return null;
    }
    const lot = this.availableLots().find((l) => l._id === lotId);
    if (!lot) {
      return null;
    }
    const qty = Number(control.value);
    if (Number.isFinite(qty) && qty > lot.currentQty) {
      return { exceedsAvailable: { max: lot.currentQty } };
    }
    return null;
  }

  private onSupplierChanged(supplierId: string): void {
    this.form.controls.receipt.setValue('', { emitEvent: false });
    this.receiptLotNumbers.set(null);
    this.receipts.set([]);
    this.supplierLots.set([]);
    this.resetLines();

    if (!supplierId) {
      return;
    }

    this.loadSupplierReceipts(supplierId);
    this.loadSupplierLots(supplierId);
  }

  private onReceiptChanged(receiptId: string): void {
    this.receiptLotNumbers.set(null);
    this.resetLines();

    if (!receiptId) {
      return;
    }

    this.purchaseReceiptService
      .getPurchaseReceiptById(receiptId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (res.success && res.data) {
            const lotNums = new Set(
              (res.data.lines ?? [])
                .map((l) => l.lotNumber)
                .filter((n): n is string => Boolean(n)),
            );
            this.receiptLotNumbers.set(lotNums);
          }
        },
        error: () => {
          this.receiptLotNumbers.set(null);
        },
      });
  }

  private resetLines(): void {
    while (this.linesArray.length > 0) {
      this.linesArray.removeAt(0);
    }
    this.linesArray.push(this.createLineGroup());
  }

  private loadSuppliers(): void {
    this.loadingSuppliers.set(true);
    this.supplierService
      .getAllSuppliers({ pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingSuppliers.set(false);
          if (res.success && Array.isArray(res.data)) {
            this.suppliers.set(res.data);
          }
        },
        error: () => {
          this.loadingSuppliers.set(false);
          this.uiService.error('Failed to load suppliers');
        },
      });
  }

  private loadSupplierReceipts(supplierId: string): void {
    this.loadingReceipts.set(true);
    this.purchaseReceiptService
      .getAllPurchaseReceipts({
        supplier: supplierId,
        status: 'posted',
        pageSize: 100,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingReceipts.set(false);
          if (res.success && Array.isArray(res.data)) {
            this.receipts.set(res.data);
          }
        },
        error: () => {
          this.loadingReceipts.set(false);
        },
      });
  }

  private loadSupplierLots(supplierId: string): void {
    this.loadingLots.set(true);
    this.purchaseReturnService
      .getAvailableLots({
        supplier: supplierId,
        onlyInStock: true,
        pageSize: 200,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingLots.set(false);
          if (res.success && Array.isArray(res.data)) {
            this.supplierLots.set(res.data);
          }
        },
        error: () => {
          this.loadingLots.set(false);
          this.uiService.error('Failed to load available lots for supplier');
        },
      });
  }

  private shouldShowError(control: AbstractControl | null): boolean {
    if (!control) {
      return false;
    }
    return control.invalid && (control.touched || this.submitted());
  }

  private todayIso(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
