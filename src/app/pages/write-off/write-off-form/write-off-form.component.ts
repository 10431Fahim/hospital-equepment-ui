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
import { StockLotItem } from '../../../interfaces/common/stock.interface';
import {
  CreateWriteOffPayload,
  WriteOffLinePayload,
  WriteOffReason,
} from '../../../interfaces/common/write-off.interface';
import { StockService } from '../../../services/common/stock.service';
import { WriteOffService } from '../../../services/common/write-off.service';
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
import { formatWriteOffLotOptionLabel } from '../write-off.utils';

@Component({
  selector: 'app-write-off-form',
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
  templateUrl: './write-off-form.component.html',
  styleUrl: './write-off-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WriteOffFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly writeOffService = inject(WriteOffService);
  private readonly stockService = inject(StockService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PlusIcon = Plus;
  readonly SaveIcon = Save;
  readonly Trash2Icon = Trash2;

  readonly loadingLots = signal(false);
  readonly saving = signal(false);
  readonly submitted = signal(false);

  readonly availableLots = signal<StockLotItem[]>([]);

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());
  readonly canSave = computed(() =>
    this.permissionService.can('stock', 'create'),
  );

  readonly reasonOptions: SelectOption<WriteOffReason>[] = [
    { label: 'Damaged', value: 'damaged' },
    { label: 'Expired', value: 'expired' },
    { label: 'Other', value: 'other' },
  ];

  readonly form = this.fb.group({
    date: [this.todayIso(), [Validators.required]],
    reason: ['damaged' as WriteOffReason, [Validators.required]],
    note: [''],
    lines: this.fb.array<FormGroup>([this.createLineGroup()]),
  });

  get linesArray(): FormArray<FormGroup> {
    return this.form.controls.lines;
  }

  ngOnInit(): void {
    this.loadLots();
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
        label: formatWriteOffLotOptionLabel(lot),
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

  getLotUnitCost(line: FormGroup): number {
    const lot = this.getSelectedLot(line);
    if (!lot) {
      return 0;
    }
    return Math.round(lot.landedUnitCost ?? lot.unitCost ?? 0);
  }

  getLineLoss(line: FormGroup): number {
    const qty = Number(line.controls['quantity'].value) || 0;
    return qty * this.getLotUnitCost(line);
  }

  getTotalQuantity(): number {
    return this.linesArray.controls.reduce(
      (sum, line) => sum + (Number(line.controls['quantity'].value) || 0),
      0,
    );
  }

  getTotalLoss(): number {
    return this.linesArray.controls.reduce(
      (sum, line) => sum + this.getLineLoss(line),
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
    if (this.loadingLots()) {
      return 'Loading lots...';
    }
    if (this.availableLots().length === 0) {
      return 'No in-stock lots available';
    }
    return 'Select lot';
  }

  getFieldError(field: 'date' | 'reason'): string {
    const control = this.form.controls[field];
    if (!control || (!control.touched && !this.submitted())) {
      return '';
    }
    if (control.hasError('required')) {
      return field === 'date'
        ? 'Write-off date is required'
        : 'Reason is required';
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

    if (this.form.invalid || this.saving() || !this.canSave()) {
      this.uiService.error('Please fix the highlighted errors before saving');
      return;
    }

    const raw = this.form.getRawValue();
    const lines: WriteOffLinePayload[] = this.linesArray.controls.map(
      (line) => ({
        lot: String(line.controls['lot'].value || ''),
        quantity: Number(line.controls['quantity'].value),
      }),
    );

    const payload: CreateWriteOffPayload = {
      date: raw.date || undefined,
      reason: (raw.reason || 'damaged') as WriteOffReason,
      note: raw.note?.trim() || undefined,
      lines,
    };

    this.saving.set(true);
    this.writeOffService
      .createWriteOff(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success && res.data?._id) {
            this.uiService.success(res.message || 'Write-off recorded');
            void this.router.navigate(['/stock/write-offs', res.data._id]);
          } else if (res.success) {
            this.uiService.success(res.message || 'Write-off recorded');
            void this.router.navigate(['/stock/write-offs']);
          } else {
            this.uiService.error(res.message || 'Could not record write-off');
          }
        },
        error: (err) => {
          this.saving.set(false);
          const message =
            err?.error?.message ||
            'Failed to record write-off. Please try again.';
          this.uiService.error(message);
        },
      });
  }

  goBack(): void {
    void this.router.navigate(['/stock/write-offs']);
  }

  private loadLots(): void {
    this.loadingLots.set(true);
    this.stockService
      .getAllLots({ onlyInStock: true, page: 1, pageSize: 200 })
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
          this.uiService.error('Could not load available lots');
        },
      });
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
