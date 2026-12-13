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
import { WarehouseItem } from '../../../interfaces/common/setup.interface';
import { StockLotItem } from '../../../interfaces/common/stock.interface';
import {
  CreateStockTransferPayload,
  StockTransferLinePayload,
} from '../../../interfaces/common/stock-transfer.interface';
import { SetupService } from '../../../services/common/setup.service';
import { StockService } from '../../../services/common/stock.service';
import { StockTransferService } from '../../../services/common/stock-transfer.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import {
  ButtonComponent,
  DateInputComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';
import { formatTransferLotOptionLabel } from '../stock-transfer.utils';

@Component({
  selector: 'app-stock-transfer-form',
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
  ],
  templateUrl: './stock-transfer-form.component.html',
  styleUrl: './stock-transfer-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockTransferFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly stockTransferService = inject(StockTransferService);
  private readonly stockService = inject(StockService);
  private readonly setupService = inject(SetupService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PlusIcon = Plus;
  readonly SaveIcon = Save;
  readonly Trash2Icon = Trash2;

  readonly loadingWarehouses = signal(false);
  readonly loadingLots = signal(false);
  readonly saving = signal(false);
  readonly submitted = signal(false);

  readonly warehouses = signal<WarehouseItem[]>([]);
  readonly availableLots = signal<StockLotItem[]>([]);

  readonly canSave = computed(() =>
    this.permissionService.can('stock', 'create'),
  );

  readonly warehouseOptions = computed<SelectOption<string>[]>(() =>
    this.warehouses()
      .filter((w) => w.isActive)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((w) => ({
        label: w.code ? `${w.name} (${w.code})` : w.name,
        value: w._id,
      })),
  );

  readonly form = this.fb.group(
    {
      date: [this.todayIso(), [Validators.required]],
      fromWarehouse: ['', [Validators.required]],
      toWarehouse: ['', [Validators.required]],
      note: [''],
      lines: this.fb.array<FormGroup>([this.createLineGroup()]),
    },
    {
      validators: [(group) => this.validateDifferentWarehouses(group)],
    },
  );

  get linesArray(): FormArray<FormGroup> {
    return this.form.controls.lines;
  }

  ngOnInit(): void {
    this.loadWarehouses();

    this.form.controls.fromWarehouse.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((warehouseId) => {
        this.onFromWarehouseChanged(warehouseId ?? '');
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
    });

    group.controls.lot.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((lotId) => {
        const lot = this.availableLots().find((l) => l._id === lotId);
        if (lot) {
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
        label: formatTransferLotOptionLabel(lot),
        value: lot._id,
      }));
  }

  getSelectedLot(line: FormGroup): StockLotItem | undefined {
    const lotId = line.controls['lot'].value as string;
    return this.availableLots().find((l) => l._id === lotId);
  }

  getAvailableQty(line: FormGroup): number {
    return this.getSelectedLot(line)?.currentQty ?? 0;
  }

  getTotalQuantity(): number {
    return this.linesArray.controls.reduce(
      (sum, line) => sum + (Number(line.controls['quantity'].value) || 0),
      0,
    );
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

  getLotPlaceholder(): string {
    if (!this.form.controls.fromWarehouse.value) {
      return 'Select source warehouse first';
    }
    if (this.loadingLots()) {
      return 'Loading lots...';
    }
    if (this.availableLots().length === 0) {
      return 'No in-stock lots in source warehouse';
    }
    return 'Select lot';
  }

  getFieldError(field: 'date' | 'fromWarehouse' | 'toWarehouse'): string {
    const control = this.form.controls[field];
    if (
      field === 'toWarehouse' &&
      this.form.hasError('sameWarehouse') &&
      (control.touched || this.submitted() || Boolean(control.value))
    ) {
      return 'Destination warehouse must be different from source warehouse';
    }
    if (!control || (!control.touched && !this.submitted())) {
      return '';
    }
    if (control.hasError('required')) {
      switch (field) {
        case 'date':
          return 'Transfer date is required';
        case 'fromWarehouse':
          return 'Source warehouse is required';
        case 'toWarehouse':
          return 'Destination warehouse is required';
      }
    }
    return '';
  }

  getLineError(line: FormGroup, field: 'lot' | 'quantity'): string {
    const control = line.controls[field];
    if (!control || (!control.touched && !this.submitted())) {
      return '';
    }
    if (control.hasError('required')) {
      return field === 'lot' ? 'Select a lot' : 'Required';
    }
    if (control.hasError('min') || control.hasError('pattern')) {
      return 'Enter a whole number ≥ 1';
    }
    if (control.hasError('exceedsAvailable')) {
      return `Max ${control.getError('exceedsAvailable').max}`;
    }
    return '';
  }

  save(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();

    if (this.form.hasError('sameWarehouse')) {
      this.uiService.error(
        'Source and destination warehouses cannot be the same',
      );
      return;
    }

    if (this.form.invalid || this.saving() || !this.canSave()) {
      this.uiService.error('Please fix the highlighted errors before saving');
      return;
    }

    const raw = this.form.getRawValue();
    const lines: StockTransferLinePayload[] = this.linesArray.controls.map(
      (line) => ({
        lot: String(line.controls['lot'].value || ''),
        quantity: Number(line.controls['quantity'].value),
      }),
    );

    const payload: CreateStockTransferPayload = {
      date: raw.date || undefined,
      fromWarehouse: String(raw.fromWarehouse || ''),
      toWarehouse: String(raw.toWarehouse || ''),
      note: raw.note?.trim() || undefined,
      lines,
    };

    this.saving.set(true);
    this.stockTransferService
      .createTransfer(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success && res.data?._id) {
            this.uiService.success(res.message || 'Stock transfer recorded');
            void this.router.navigate(['/stock/transfers', res.data._id]);
          } else if (res.success) {
            this.uiService.success(res.message || 'Stock transfer recorded');
            void this.router.navigate(['/stock/transfers']);
          } else {
            this.uiService.error(
              res.message || 'Could not record stock transfer',
            );
          }
        },
        error: (err) => {
          this.saving.set(false);
          const message =
            err?.error?.message ||
            'Failed to record stock transfer. Please try again.';
          this.uiService.error(message);
        },
      });
  }

  goBack(): void {
    void this.router.navigate(['/stock/transfers']);
  }

  private onFromWarehouseChanged(warehouseId: string): void {
    this.availableLots.set([]);
    this.linesArray.clear();
    this.linesArray.push(this.createLineGroup());

    if (!warehouseId) {
      return;
    }

    this.loadingLots.set(true);
    this.stockService
      .getAllLots({
        warehouse: warehouseId,
        onlyInStock: true,
        page: 1,
        pageSize: 200,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingLots.set(false);
          if (res.success && Array.isArray(res.data)) {
            this.availableLots.set(res.data.filter((l) => l.currentQty > 0));
          } else {
            this.availableLots.set([]);
          }
        },
        error: () => {
          this.loadingLots.set(false);
          this.availableLots.set([]);
          this.uiService.error('Could not load lots for selected warehouse');
        },
      });
  }

  private loadWarehouses(): void {
    this.loadingWarehouses.set(true);
    this.setupService
      .getWarehouses({ page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingWarehouses.set(false);
          if (res.success && Array.isArray(res.data)) {
            this.warehouses.set(res.data);
          }
        },
        error: () => {
          this.loadingWarehouses.set(false);
          this.uiService.error('Could not load warehouses');
        },
      });
  }

  private validateDifferentWarehouses(
    control: AbstractControl,
  ): ValidationErrors | null {
    const from = control.get('fromWarehouse')?.value as string;
    const to = control.get('toWarehouse')?.value as string;
    if (from && to && from === to) {
      return { sameWarehouse: true };
    }
    return null;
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
    if (!Number.isFinite(qty) || qty <= lot.currentQty) {
      return null;
    }
    return { exceedsAvailable: { max: lot.currentQty, actual: qty } };
  }

  private todayIso(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
