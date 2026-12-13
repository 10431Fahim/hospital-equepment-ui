import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  LucideAngularModule,
  Pencil,
  Plus,
  Power,
  PowerOff,
  Star,
} from 'lucide-angular';
import { Observable } from 'rxjs';
import {
  PaymentMethodItem,
  PaymentMethodKind,
  UnitItem,
  WarehouseItem,
} from '../../../interfaces/common/setup.interface';
import { ResponsePayload } from '../../../interfaces/core/response-payload.interface';
import { SetupService } from '../../../services/common/setup.service';
import { UiService } from '../../../services/core/ui.service';
import {
  BadgeComponent,
  ButtonComponent,
  DataTableColumn,
  DataTableComponent,
  InputComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

export type SimpleListMode = 'units' | 'payment-methods' | 'warehouses';

type SimpleListRow = (UnitItem | PaymentMethodItem | WarehouseItem) & {
  shortName?: string;
  kind?: PaymentMethodKind;
  code?: string;
  address?: string;
  isDefault?: boolean;
};

interface ModeMeta {
  title: string;
  subtitle: string;
  addLabel: string;
  singular: string;
  emptyTitle: string;
  emptyMessage: string;
}

const MODE_META: Record<SimpleListMode, ModeMeta> = {
  units: {
    title: 'Units',
    subtitle: 'Measurement units used for products (e.g. Piece, Box, Vial).',
    addLabel: 'Add unit',
    singular: 'unit',
    emptyTitle: 'No units',
    emptyMessage: 'Add a measurement unit to assign to products.',
  },
  'payment-methods': {
    title: 'Payment methods',
    subtitle: 'Accepted payment methods for sales receipts, expenses, and supplier payments.',
    addLabel: 'Add payment method',
    singular: 'payment method',
    emptyTitle: 'No payment methods',
    emptyMessage: 'Add a payment method such as Cash, Bank, or Mobile.',
  },
  warehouses: {
    title: 'Warehouses',
    subtitle: 'Storage locations for stock lots. One warehouse is marked as default.',
    addLabel: 'Add warehouse',
    singular: 'warehouse',
    emptyTitle: 'No warehouses',
    emptyMessage: 'Add at least one warehouse or store location.',
  },
};

const PAYMENT_KIND_OPTIONS: SelectOption<PaymentMethodKind>[] = [
  { label: 'Cash', value: 'cash' },
  { label: 'Bank', value: 'bank' },
  { label: 'Mobile', value: 'mobile' },
  { label: 'Other', value: 'other' },
];

@Component({
  selector: 'app-simple-lists',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DataTableComponent,
    BadgeComponent,
  ],
  templateUrl: './simple-lists.component.html',
  styleUrl: './simple-lists.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SimpleListsComponent implements OnInit, OnChanges {
  private readonly fb = inject(FormBuilder);
  private readonly setupService = inject(SetupService);
  private readonly uiService = inject(UiService);

  @Input({ required: true }) mode: SimpleListMode = 'units';

  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly StarIcon = Star;
  readonly PowerIcon = Power;
  readonly PowerOffIcon = PowerOff;

  readonly paymentKindOptions = PAYMENT_KIND_OPTIONS;

  @ViewChild('kindTpl', { static: true })
  kindTpl!: NonNullable<DataTableColumn<SimpleListRow>['cellTemplate']>;

  @ViewChild('defaultTpl', { static: true })
  defaultTpl!: NonNullable<DataTableColumn<SimpleListRow>['cellTemplate']>;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<SimpleListRow>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<SimpleListRow>['cellTemplate']>;

  readonly rows = signal<SimpleListRow[]>([]);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly formOpen = signal(false);
  readonly editingId = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    shortName: [''],
    kind: ['cash' as PaymentMethodKind],
    code: [''],
    address: [''],
    isDefault: [false],
  });

  columns: DataTableColumn<SimpleListRow>[] = [];
  private initialized = false;

  get meta(): ModeMeta {
    return MODE_META[this.mode];
  }

  ngOnInit(): void {
    this.initialized = true;
    this.configureMode();
    this.loadRows();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['mode'] && this.initialized) {
      this.closeForm();
      this.configureMode();
      this.loadRows();
    }
  }

  private configureMode(): void {
    const { shortName, kind, code } = this.form.controls;
    shortName.clearValidators();
    kind.clearValidators();
    code.clearValidators();

    if (this.mode === 'units') {
      shortName.setValidators([Validators.required]);
      this.columns = [
        { key: 'name', label: 'Unit name' },
        { key: 'shortName', label: 'Short name' },
        { key: 'isActive', label: 'Status', cellTemplate: this.statusTpl },
        { key: 'actions', label: 'Actions', align: 'right', cellTemplate: this.actionsTpl },
      ];
    } else if (this.mode === 'payment-methods') {
      kind.setValidators([Validators.required]);
      this.columns = [
        { key: 'name', label: 'Method name' },
        { key: 'kind', label: 'Kind', cellTemplate: this.kindTpl },
        { key: 'isActive', label: 'Status', cellTemplate: this.statusTpl },
        { key: 'actions', label: 'Actions', align: 'right', cellTemplate: this.actionsTpl },
      ];
    } else {
      code.setValidators([Validators.required]);
      this.columns = [
        { key: 'name', label: 'Warehouse' },
        { key: 'code', label: 'Code' },
        { key: 'address', label: 'Address', hideOnMobile: true },
        { key: 'isDefault', label: 'Default', cellTemplate: this.defaultTpl },
        { key: 'isActive', label: 'Status', cellTemplate: this.statusTpl },
        { key: 'actions', label: 'Actions', align: 'right', cellTemplate: this.actionsTpl },
      ];
    }

    shortName.updateValueAndValidity({ emitEvent: false });
    kind.updateValueAndValidity({ emitEvent: false });
    code.updateValueAndValidity({ emitEvent: false });
  }

  kindLabel(kind?: PaymentMethodKind): string {
    return (
      PAYMENT_KIND_OPTIONS.find((opt) => opt.value === kind)?.label ??
      kind ??
      '—'
    );
  }

  loadRows(): void {
    this.loading.set(true);
    let req$: Observable<ResponsePayload<SimpleListRow[]>>;

    if (this.mode === 'units') {
      req$ = this.setupService.getUnits({ pageSize: 100 });
    } else if (this.mode === 'payment-methods') {
      req$ = this.setupService.getPaymentMethods({ pageSize: 100 });
    } else {
      req$ = this.setupService.getWarehouses({ pageSize: 100 });
    }

    req$.subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(
          err?.error?.message || `Failed to load ${this.meta.title.toLowerCase()}.`,
        );
      },
    });
  }

  openCreate(): void {
    this.editingId.set(null);
    this.form.reset({
      name: '',
      shortName: '',
      kind: 'cash',
      code: '',
      address: '',
      isDefault: false,
    });
    this.formOpen.set(true);
  }

  openEdit(row: SimpleListRow): void {
    this.editingId.set(row._id);
    this.form.reset({
      name: row.name ?? '',
      shortName: row.shortName ?? '',
      kind: row.kind ?? 'cash',
      code: row.code ?? '',
      address: row.address ?? '',
      isDefault: Boolean(row.isDefault),
    });
    this.formOpen.set(true);
  }

  closeForm(): void {
    this.formOpen.set(false);
    this.editingId.set(null);
  }

  getError(
    controlName: 'name' | 'shortName' | 'kind' | 'code',
  ): string {
    const control = this.form.controls[controlName];
    if (!control.touched && !control.dirty) {
      return '';
    }
    if (control.hasError('required')) {
      return 'This field is required.';
    }
    return '';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const id = this.editingId();
    this.saving.set(true);

    let request$: Observable<ResponsePayload<unknown>>;
    if (this.mode === 'units') {
      const payload = {
        name: raw.name.trim(),
        shortName: raw.shortName.trim(),
      };
      request$ = id
        ? this.setupService.updateUnit(id, payload)
        : this.setupService.addUnit(payload);
    } else if (this.mode === 'payment-methods') {
      const payload = {
        name: raw.name.trim(),
        kind: raw.kind,
      };
      request$ = id
        ? this.setupService.updatePaymentMethod(id, payload)
        : this.setupService.addPaymentMethod(payload);
    } else {
      const payload = {
        name: raw.name.trim(),
        code: raw.code.trim().toUpperCase(),
        address: raw.address.trim(),
        isDefault: raw.isDefault,
      };
      request$ = id
        ? this.setupService.updateWarehouse(id, payload)
        : this.setupService.addWarehouse(payload);
    }

    request$.subscribe({
      next: () => {
        this.saving.set(false);
        this.closeForm();
        this.uiService.success(
          `${this.capitalize(this.meta.singular)} ${id ? 'updated' : 'created'}.`,
        );
        this.loadRows();
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(
          err?.error?.message || `Failed to save ${this.meta.singular}.`,
        );
      },
    });
  }

  setDefaultWarehouse(row: SimpleListRow): void {
    if (this.mode !== 'warehouses') {
      return;
    }
    this.setupService.updateWarehouse(row._id, { isDefault: true }).subscribe({
      next: () => {
        this.uiService.success(`${row.name} set as default warehouse.`);
        this.loadRows();
      },
      error: (err) => {
        this.uiService.error(
          err?.error?.message || 'Failed to set default warehouse.',
        );
      },
    });
  }

  toggleActive(row: SimpleListRow): void {
    const nextActive = !row.isActive;
    const actionLabel = nextActive ? 'Activate' : 'Deactivate';
    this.uiService
      .confirm({
        title: `${actionLabel} ${this.meta.singular}`,
        message: `${actionLabel} "${row.name}"?`,
        confirmLabel: actionLabel,
        tone: nextActive ? 'primary' : 'danger',
      })
      .subscribe((confirmed) => {
        if (!confirmed) {
          return;
        }

        let request$: Observable<ResponsePayload<unknown>>;
        if (this.mode === 'units') {
          request$ = this.setupService.setUnitActive(row._id, nextActive);
        } else if (this.mode === 'payment-methods') {
          request$ = this.setupService.setPaymentMethodActive(
            row._id,
            nextActive,
          );
        } else {
          request$ = this.setupService.setWarehouseActive(row._id, nextActive);
        }

        request$.subscribe({
          next: () => {
            this.uiService.success(
              `${this.capitalize(this.meta.singular)} ${nextActive ? 'activated' : 'deactivated'}.`,
            );
            this.loadRows();
          },
          error: (err) => {
            this.uiService.error(
              err?.error?.message || 'Failed to update status.',
            );
          },
        });
      });
  }

  private capitalize(value: string): string {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }
}
