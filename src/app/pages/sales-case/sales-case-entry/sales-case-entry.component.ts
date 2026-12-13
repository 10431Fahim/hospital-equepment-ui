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
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import {
  AlertTriangle,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  LucideAngularModule,
  Plus,
  QrCode,
  Save,
  Trash2,
  UserPlus,
  X,
} from 'lucide-angular';
import { forkJoin } from 'rxjs';
import {
  CaseCalculationResult,
  HospitalChargeMode,
  calculateCase,
} from '../../../core/utils/case-calculation.util';
import { DoctorItem } from '../../../interfaces/common/doctor.interface';
import { HospitalItem } from '../../../interfaces/common/hospital.interface';
import {
  ProductItem,
  ProductVariantItem,
} from '../../../interfaces/common/product.interface';
import {
  CreateSalesCasePayload,
  SalesCaseCollectedBy,
  SalesCaseItem,
} from '../../../interfaces/common/sales-case.interface';
import {
  LotPickerItem,
  StockLotItem,
} from '../../../interfaces/common/stock.interface';
import { TechnicianItem } from '../../../interfaces/common/technician.interface';
import { DoctorService } from '../../../services/common/doctor.service';
import { HospitalService } from '../../../services/common/hospital.service';
import { ProductService } from '../../../services/common/product.service';
import { QuotationService } from '../../../services/common/quotation.service';
import { SalesCaseService } from '../../../services/common/sales-case.service';
import { StockService } from '../../../services/common/stock.service';
import { TechnicianService } from '../../../services/common/technician.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { QuickAddDoctorComponent } from '../../../shared/dialogs/quick-add-doctor/quick-add-doctor.component';
import { QuickAddTechnicianComponent } from '../../../shared/dialogs/quick-add-technician/quick-add-technician.component';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BarcodeScannerComponent,
  ButtonComponent,
  DateInputComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';
import { CaseLotPickerComponent } from '../case-lot-picker/case-lot-picker.component';
import { CaseMoneyPanelComponent } from '../case-money-panel/case-money-panel.component';

interface DraftLineMeta {
  lotNumber?: string;
  availableQty?: number;
  lotUnitCost?: number | null;
}

interface SalesCaseDraft {
  step: number;
  header: {
    date: string;
    hospital: string;
    patientName: string;
    patientId: string;
    doctor: string;
    technicians: string[];
    collectedBy: SalesCaseCollectedBy;
    note: string;
  };
  lines: Array<{
    product: string;
    variant: string;
    lot: string;
    quantity: number;
    unitPrice: number;
    meta?: DraftLineMeta;
  }>;
  money: {
    doctorDiscount: number;
    patientPartyLess: number;
    hospitalChargeMode: HospitalChargeMode;
    hospitalChargeValue: number;
    specialDiscountEnabled: boolean;
    specialDiscountPercent: number;
    doctorPay: number;
    technicianPay: number;
  };
  allowExpiredOverride: boolean;
  overrideReason: string;
}

@Component({
  selector: 'app-sales-case-entry',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DateInputComponent,
    BarcodeScannerComponent,
    CaseLotPickerComponent,
    CaseMoneyPanelComponent,
    TakaPipe,
  ],
  templateUrl: './sales-case-entry.component.html',
  styleUrl: './sales-case-entry.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesCaseEntryComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly salesCaseService = inject(SalesCaseService);
  private readonly quotationService = inject(QuotationService);
  private readonly hospitalService = inject(HospitalService);
  private readonly doctorService = inject(DoctorService);
  private readonly technicianService = inject(TechnicianService);
  private readonly productService = inject(ProductService);
  private readonly stockService = inject(StockService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly PlusIcon = Plus;
  readonly TrashIcon = Trash2;
  readonly SaveIcon = Save;
  readonly QrCodeIcon = QrCode;
  readonly UserPlusIcon = UserPlus;
  readonly AlertIcon = AlertTriangle;
  readonly ChevronLeftIcon = ChevronLeft;
  readonly ChevronRightIcon = ChevronRight;
  readonly XIcon = X;

  readonly editId = signal<string | null>(null);
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly saveError = signal('');
  readonly draftRestored = signal(false);
  readonly currentStep = signal<1 | 2 | 3>(1);
  readonly isMobile = signal(false);
  readonly scannerOpen = signal(false);
  readonly scanningLookup = signal(false);

  readonly hospitals = signal<HospitalItem[]>([]);
  readonly doctors = signal<DoctorItem[]>([]);
  readonly technicians = signal<TechnicianItem[]>([]);
  readonly products = signal<ProductItem[]>([]);
  readonly variantsByProduct = signal<Record<string, ProductVariantItem[]>>({});
  readonly lineMeta = signal<DraftLineMeta[]>([{}]);

  readonly allowExpiredOverride = signal(false);
  readonly overrideReason = signal('');
  readonly calcTick = signal(0);

  pendingTechToAdd = '';

  readonly collectedByOptions: SelectOption<SalesCaseCollectedBy>[] = [
    { label: 'Company', value: 'company' },
    { label: 'Technician', value: 'technician' },
    { label: 'Doctor', value: 'doctor' },
    { label: 'Hospital', value: 'hospital' },
  ];

  readonly form = this.fb.group({
    header: this.fb.nonNullable.group({
      date: [this.todayIsoDate(), [Validators.required]],
      hospital: ['', [Validators.required]],
      patientName: [''],
      patientId: [''],
      doctor: ['', [Validators.required]],
      technicians: [[] as string[]],
      collectedBy: ['company' as SalesCaseCollectedBy, [Validators.required]],
      note: [''],
    }),
    lines: this.fb.array<FormGroup>([this.createLineGroup()]),
    money: this.fb.nonNullable.group({
      doctorDiscount: [0, [Validators.min(0)]],
      patientPartyLess: [0, [Validators.min(0)]],
      hospitalChargeMode: ['percent' as HospitalChargeMode],
      hospitalChargeValue: [0, [Validators.min(0)]],
      specialDiscountEnabled: [false],
      specialDiscountPercent: [0, [Validators.min(0), Validators.max(100)]],
      doctorPay: [0, [Validators.min(0)]],
      technicianPay: [0, [Validators.min(0)]],
    }),
  });

  readonly canSeeProfit = computed(() => this.permissionService.canSeeProfit());

  readonly hospitalOptions = computed<SelectOption<string>[]>(() =>
    this.hospitals().map((h) => ({
      label: h.shortName ? `${h.name} (${h.shortName})` : h.name,
      value: h._id,
    })),
  );

  readonly selectedHospital = computed<HospitalItem | null>(() => {
    this.calcTick();
    const id = this.headerGroup.controls.hospital.value;
    return this.hospitals().find((h) => h._id === id) ?? null;
  });

  readonly doctorOptions = computed<SelectOption<string>[]>(() => {
    this.calcTick();
    const hospitalId = this.headerGroup.controls.hospital.value;
    const allDoctors = this.doctors();
    if (!hospitalId) {
      return allDoctors.map((d) => ({
        label: `${d.title} ${d.name}`.trim(),
        value: d._id,
      }));
    }

    const matching: DoctorItem[] = [];
    const others: DoctorItem[] = [];
    for (const doc of allDoctors) {
      const linked = (doc.hospitals ?? []).some((h) =>
        typeof h === 'string' ? h === hospitalId : h._id === hospitalId,
      );
      if (linked) {
        matching.push(doc);
      } else {
        others.push(doc);
      }
    }
    return [...matching, ...others].map((d) => ({
      label: `${d.title} ${d.name}`.trim(),
      value: d._id,
    }));
  });

  readonly technicianOptions = computed<SelectOption<string>[]>(() => {
    this.calcTick();
    const selectedIds = new Set(this.headerGroup.controls.technicians.value);
    return this.technicians()
      .filter((t) => !selectedIds.has(t._id))
      .map((t) => ({
        label: t.phone ? `${t.name} (${t.phone})` : t.name,
        value: t._id,
      }));
  });

  readonly selectedTechnicians = computed<TechnicianItem[]>(() => {
    this.calcTick();
    const selectedIds = this.headerGroup.controls.technicians.value;
    const map = new Map(this.technicians().map((t) => [t._id, t]));
    return selectedIds
      .map((id) => map.get(id))
      .filter((t): t is TechnicianItem => Boolean(t));
  });

  readonly productOptions = computed<SelectOption<string>[]>(() =>
    this.products().map((p) => ({
      label: p.code ? `${p.name} (${p.code})` : p.name,
      value: p._id,
    })),
  );

  readonly missingPatientWarning = computed(() => {
    this.calcTick();
    const name = (this.headerGroup.controls.patientName.value || '').trim();
    const pid = (this.headerGroup.controls.patientId.value || '').trim();
    return !name || !pid;
  });

  readonly calcResult = computed<CaseCalculationResult>(() => {
    this.calcTick();
    const rawMoney = this.moneyGroup.getRawValue();
    const metas = this.lineMeta();
    const lines = this.linesArray.controls.map((group, idx) => ({
      quantity: Number(group.get('quantity')?.value ?? 0),
      unitPrice: Number(group.get('unitPrice')?.value ?? 0),
      lotUnitCost: metas[idx]?.lotUnitCost ?? null,
    }));

    return calculateCase({
      lines,
      doctorDiscount: Number(rawMoney.doctorDiscount ?? 0),
      patientPartyLess: Number(rawMoney.patientPartyLess ?? 0),
      hospitalCharge: {
        mode: rawMoney.hospitalChargeMode,
        value: Number(rawMoney.hospitalChargeValue ?? 0),
      },
      specialDiscount: {
        enabled: Boolean(rawMoney.specialDiscountEnabled),
        percent: Number(rawMoney.specialDiscountPercent ?? 0),
      },
      doctorPay: Number(rawMoney.doctorPay ?? 0),
      technicianPay: Number(rawMoney.technicianPay ?? 0),
    });
  });

  get headerGroup() {
    return this.form.controls.header;
  }

  get linesArray(): FormArray<FormGroup> {
    return this.form.controls.lines;
  }

  get moneyGroup() {
    return this.form.controls.money;
  }

  private get draftStorageKey(): string {
    return `him_sales_case_draft_${this.editId() || 'new'}`;
  }

  ngOnInit(): void {
    this.setupViewportListener();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId.set(id);
    }

    this.form.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.calcTick.update((v) => v + 1);
        if (!this.loading() && !this.saving()) {
          this.saveDraftToSession();
        }
      });

    this.headerGroup.controls.hospital.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((hospitalId) => {
        if (!this.loading() && hospitalId) {
          this.applyHospitalDefaults(hospitalId);
        }
      });

    this.headerGroup.controls.doctor.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((doctorId) => {
        if (!this.loading() && doctorId) {
          this.applyDoctorDefaultPay(doctorId);
        }
      });

    this.loadReferenceData();
  }

  private setupViewportListener(): void {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const mq = window.matchMedia('(max-width: 767px)');
    this.isMobile.set(mq.matches);
    const handler = (e: MediaQueryListEvent) => this.isMobile.set(e.matches);
    mq.addEventListener('change', handler);
    this.destroyRef.onDestroy(() => mq.removeEventListener('change', handler));
  }

  private loadReferenceData(): void {
    this.loading.set(true);
    forkJoin({
      hospitals: this.hospitalService.getAllHospitals({
        isActive: true,
        pageSize: 200,
      }),
      doctors: this.doctorService.getAllDoctors({
        isActive: true,
        pageSize: 300,
      }),
      technicians: this.technicianService.getAllTechnicians({
        isActive: true,
        pageSize: 200,
      }),
      products: this.productService.getAllProducts({
        isActive: true,
        pageSize: 500,
      }),
    }).subscribe({
      next: ({ hospitals, doctors, technicians, products }) => {
        this.hospitals.set(hospitals.data ?? []);
        this.doctors.set(doctors.data ?? []);
        this.technicians.set(technicians.data ?? []);
        this.products.set(products.data ?? []);

        const id = this.editId();
        const quotationId =
          this.route.snapshot.queryParamMap.get('quotationId') || '';
        if (id) {
          this.loadExistingCase(id);
        } else if (quotationId) {
          this.loadFromQuotation(quotationId);
        } else {
          this.restoreDraftFromSession();
          this.loading.set(false);
          this.calcTick.update((v) => v + 1);
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error('Could not load reference data. Please refresh.');
      },
    });
  }

  private loadFromQuotation(quotationId: string): void {
    this.quotationService.convertToCaseDraft(quotationId).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          const draft = res.data;
          this.headerGroup.patchValue({
            date: draft.date ? draft.date.slice(0, 10) : this.todayIsoDate(),
            hospital: draft.hospital ?? '',
            patientName: draft.patientName ?? '',
            patientId: draft.patientId ?? '',
            doctor: draft.doctor ?? '',
            technicians: [],
            note: draft.note ?? '',
          });
          this.linesArray.clear();
          const metas: DraftLineMeta[] = [];
          for (const line of draft.lines ?? []) {
            this.linesArray.push(
              this.createLineGroup({
                product: line.product,
                variant: line.variant ?? '',
                lot: '',
                quantity: line.quantity,
                unitPrice: line.unitPrice,
              }),
            );
            metas.push({});
            if (line.product) {
              this.loadVariantsForProduct(line.product);
            }
          }
          if (this.linesArray.length === 0) {
            this.linesArray.push(this.createLineGroup());
            metas.push({});
          }
          this.lineMeta.set(metas);
          this.uiService.info(
            `Prefilled from quotation ${draft.quotationNo}. Select lots for each line.`,
          );
        } else {
          this.uiService.error(res.message || 'Could not convert quotation.');
        }
        this.loading.set(false);
        this.calcTick.update((v) => v + 1);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error('Could not load quotation draft.');
      },
    });
  }

  private loadExistingCase(id: string): void {
    this.salesCaseService.getSalesCaseById(id).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.populateFromCase(res.data);
          this.restoreDraftFromSession();
        } else {
          this.uiService.error(res.message || 'Could not load case.');
        }
        this.loading.set(false);
        this.calcTick.update((v) => v + 1);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error('Could not load case details.');
      },
    });
  }

  private populateFromCase(item: SalesCaseItem): void {
    const hospitalId =
      typeof item.hospital === 'string' ? item.hospital : item.hospital?._id;
    const doctorId =
      typeof item.doctor === 'string' ? item.doctor : item.doctor?._id;
    const techIds = (item.technicians ?? []).map((t) =>
      typeof t.technician === 'string' ? t.technician : t.technician._id,
    );

    this.headerGroup.patchValue({
      date: item.date ? item.date.slice(0, 10) : this.todayIsoDate(),
      hospital: hospitalId ?? '',
      patientName: item.patientName ?? '',
      patientId: item.patientId ?? '',
      doctor: doctorId ?? '',
      technicians: techIds,
      collectedBy: item.collectedBy ?? 'company',
      note: item.note ?? '',
    });

    this.linesArray.clear();
    const metas: DraftLineMeta[] = [];
    for (const line of item.lines ?? []) {
      const productId =
        typeof line.product === 'string' ? line.product : line.product._id;
      const variantId = line.variant
        ? typeof line.variant === 'string'
          ? line.variant
          : line.variant._id
        : '';
      const lotId = typeof line.lot === 'string' ? line.lot : line.lot._id;

      this.linesArray.push(
        this.createLineGroup({
          product: productId,
          variant: variantId,
          lot: lotId,
          quantity: line.quantity,
          unitPrice: line.unitPrice,
        }),
      );
      metas.push({
        lotNumber: line.lotNumber,
        lotUnitCost: line.lotUnitCost ?? null,
      });
      if (productId) {
        this.loadVariantsForProduct(productId);
      }
    }
    if (this.linesArray.length === 0) {
      this.linesArray.push(this.createLineGroup());
      metas.push({});
    }
    this.lineMeta.set(metas);

    this.moneyGroup.patchValue({
      doctorDiscount: item.doctorDiscount ?? 0,
      patientPartyLess: item.patientPartyLess ?? 0,
      hospitalChargeMode: item.hospitalCharge?.mode ?? 'percent',
      hospitalChargeValue: item.hospitalCharge?.value ?? 0,
      specialDiscountEnabled: Boolean(item.specialDiscount?.enabled),
      specialDiscountPercent: item.specialDiscount?.percent ?? 0,
      doctorPay: item.doctorPay ?? 0,
      technicianPay: item.technicianPay ?? 0,
    });

    this.allowExpiredOverride.set(Boolean(item.allowExpiredOverride));
    this.overrideReason.set(item.overrideReason ?? '');
  }

  private applyHospitalDefaults(hospitalId: string): void {
    const hospital = this.hospitals().find((h) => h._id === hospitalId);
    if (!hospital) {
      return;
    }

    this.moneyGroup.patchValue({
      hospitalChargeMode: hospital.defaultChargeType ?? 'percent',
      hospitalChargeValue: hospital.defaultChargeValue ?? 0,
      specialDiscountEnabled: Boolean(hospital.hasSpecialDiscount),
      specialDiscountPercent: hospital.hasSpecialDiscount
        ? (hospital.specialDiscountPercent ?? 0)
        : 0,
      doctorPay: hospital.defaultDoctorPay ?? 0,
      technicianPay: hospital.defaultTechnicianPay ?? 0,
    });
  }

  private applyDoctorDefaultPay(doctorId: string): void {
    const doctor = this.doctors().find((d) => d._id === doctorId);
    if (doctor && doctor.defaultCommission > 0) {
      this.moneyGroup.patchValue({ doctorPay: doctor.defaultCommission });
    }
  }

  createLineGroup(initial?: {
    product?: string;
    variant?: string;
    lot?: string;
    quantity?: number;
    unitPrice?: number;
  }): FormGroup {
    return this.fb.nonNullable.group({
      product: [initial?.product ?? '', [Validators.required]],
      variant: [initial?.variant ?? ''],
      lot: [initial?.lot ?? '', [Validators.required]],
      quantity: [
        initial?.quantity ?? 1,
        [Validators.required, Validators.min(1)],
      ],
      unitPrice: [
        initial?.unitPrice ?? 0,
        [Validators.required, Validators.min(0)],
      ],
    });
  }

  addLine(): void {
    this.linesArray.push(this.createLineGroup());
    this.lineMeta.update((m) => [...m, {}]);
    this.calcTick.update((v) => v + 1);
  }

  removeLine(index: number): void {
    if (this.linesArray.length <= 1) {
      return;
    }
    this.linesArray.removeAt(index);
    this.lineMeta.update((m) => m.filter((_, i) => i !== index));
    this.calcTick.update((v) => v + 1);
  }

  onProductChange(index: number): void {
    const group = this.linesArray.at(index);
    const productId = group.get('product')?.value as string;
    const product = this.products().find((p) => p._id === productId);

    group.patchValue({
      variant: '',
      lot: '',
      unitPrice: product?.defaultSellingPrice ?? 0,
    });
    this.updateLineMeta(index, {});

    if (productId) {
      this.loadVariantsForProduct(productId);
    }
  }

  onVariantChange(index: number): void {
    const group = this.linesArray.at(index);
    group.patchValue({ lot: '' });
    this.updateLineMeta(index, {});
  }

  onLotSelected(index: number, lot: LotPickerItem): void {
    const group = this.linesArray.at(index);
    group.patchValue({ lot: lot._id });
    this.updateLineMeta(index, {
      lotNumber: lot.lotNumber,
      availableQty: lot.availableQty,
      lotUnitCost: lot.landedUnitCost ?? null,
    });
    this.calcTick.update((v) => v + 1);
  }

  onOverrideChanged(event: {
    allowExpiredOverride: boolean;
    overrideReason: string;
  }): void {
    this.allowExpiredOverride.set(event.allowExpiredOverride);
    this.overrideReason.set(event.overrideReason);
    this.saveDraftToSession();
  }

  getVariantOptions(productId: string | null | undefined): SelectOption<string>[] {
    if (!productId) {
      return [];
    }
    const variants = this.variantsByProduct()[productId] ?? [];
    return variants.map((v) => ({
      label: v.sizeLabel || v.sku || 'Variant',
      value: v._id,
    }));
  }

  hasVariants(productId: string | null | undefined): boolean {
    if (!productId) {
      return false;
    }
    return (this.variantsByProduct()[productId] ?? []).length > 0;
  }

  private loadVariantsForProduct(productId: string): void {
    if (this.variantsByProduct()[productId]) {
      return;
    }
    this.productService
      .getVariantsByProduct(productId, { isActive: true, pageSize: 100 })
      .subscribe({
        next: (res) => {
          if (res.success && res.data) {
            this.variantsByProduct.update((map) => ({
              ...map,
              [productId]: res.data ?? [],
            }));
          }
        },
      });
  }

  private updateLineMeta(index: number, meta: DraftLineMeta): void {
    this.lineMeta.update((list) => {
      const next = [...list];
      next[index] = meta;
      return next;
    });
  }

  onLineInputKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !this.isMobile()) {
      event.preventDefault();
      this.addLine();
    }
  }

  addTechnician(techId: string): void {
    if (!techId) {
      return;
    }
    const current = this.headerGroup.controls.technicians.value;
    if (!current.includes(techId)) {
      this.headerGroup.controls.technicians.setValue([...current, techId]);
    }
    this.pendingTechToAdd = '';
  }

  removeTechnician(techId: string): void {
    const current = this.headerGroup.controls.technicians.value;
    this.headerGroup.controls.technicians.setValue(
      current.filter((id) => id !== techId),
    );
  }

  openQuickAddDoctor(): void {
    const ref = this.dialog.open(QuickAddDoctorComponent, {
      width: '440px',
      maxWidth: '95vw',
      data: {
        hospitalId: this.headerGroup.controls.hospital.value || undefined,
      },
    });

    ref.afterClosed().subscribe((created: DoctorItem | null | undefined) => {
      if (created?._id) {
        this.doctors.update((list) => [created, ...list]);
        this.headerGroup.controls.doctor.setValue(created._id);
      }
    });
  }

  openQuickAddTechnician(): void {
    const ref = this.dialog.open(QuickAddTechnicianComponent, {
      width: '420px',
      maxWidth: '95vw',
    });

    ref.afterClosed().subscribe((created: TechnicianItem | null | undefined) => {
      if (created?._id) {
        this.technicians.update((list) => [created, ...list]);
        this.addTechnician(created._id);
      }
    });
  }

  toggleScanner(): void {
    this.scannerOpen.update((v) => !v);
  }

  onBarcodeScanned(code: string): void {
    const trimmed = (code || '').trim();
    if (!trimmed) {
      return;
    }
    this.scanningLookup.set(true);
    this.stockService
      .getAllLots({ search: trimmed, onlyInStock: true, pageSize: 20 })
      .subscribe({
        next: (res) => {
          this.scanningLookup.set(false);
          const lots = res.data ?? [];
          const exact = lots.find(
            (l) =>
              l.lotNumber === trimmed ||
              l.barcode === trimmed ||
              l.lotFields?.barcode === trimmed,
          );
          const matched = exact ?? (lots.length === 1 ? lots[0] : null);
          if (!matched) {
            this.uiService.info(`No in-stock lot matched "${trimmed}".`);
            return;
          }
          this.applyScannedLot(matched);
          this.scannerOpen.set(false);
          this.uiService.success(`Selected lot ${matched.lotNumber}.`);
        },
        error: () => {
          this.scanningLookup.set(false);
          this.uiService.error('Could not look up scanned barcode.');
        },
      });
  }

  private applyScannedLot(lot: StockLotItem): void {
    const productId =
      typeof lot.product === 'string' ? lot.product : lot.product._id;
    const variantId = lot.variant
      ? typeof lot.variant === 'string'
        ? lot.variant
        : lot.variant._id
      : '';
    const product = this.products().find((p) => p._id === productId);
    const unitPrice = product?.defaultSellingPrice ?? 0;

    if (productId) {
      this.loadVariantsForProduct(productId);
    }

    let targetIndex = this.linesArray.controls.findIndex(
      (g) => !g.get('product')?.value && !g.get('lot')?.value,
    );
    if (targetIndex === -1) {
      this.addLine();
      targetIndex = this.linesArray.length - 1;
    }

    this.linesArray.at(targetIndex).patchValue({
      product: productId,
      variant: variantId,
      lot: lot._id,
      quantity: 1,
      unitPrice,
    });
    this.updateLineMeta(targetIndex, {
      lotNumber: lot.lotNumber,
      availableQty: lot.balance ?? lot.currentQty,
      lotUnitCost: lot.landedUnitCost ?? null,
    });
    this.calcTick.update((v) => v + 1);
  }

  goToStep(step: 1 | 2 | 3): void {
    if (step > 1 && this.headerGroup.invalid) {
      this.headerGroup.markAllAsTouched();
      this.submitted.set(true);
      this.uiService.error('Please select hospital and doctor first.');
      return;
    }
    if (step === 3 && this.linesArray.invalid) {
      this.linesArray.markAllAsTouched();
      this.submitted.set(true);
      this.uiService.error('Please complete at least one product and lot line.');
      return;
    }
    this.currentStep.set(step);
    this.saveDraftToSession();
  }

  nextStep(): void {
    const step = this.currentStep();
    if (step === 1) {
      this.goToStep(2);
    } else if (step === 2) {
      this.goToStep(3);
    }
  }

  prevStep(): void {
    const step = this.currentStep();
    if (step === 3) {
      this.currentStep.set(2);
    } else if (step === 2) {
      this.currentStep.set(1);
    }
  }

  saveCase(): void {
    this.submitted.set(true);
    this.saveError.set('');

    if (this.headerGroup.invalid) {
      this.headerGroup.markAllAsTouched();
      if (this.isMobile()) {
        this.currentStep.set(1);
      }
      this.saveError.set('Please select hospital and consultant doctor.');
      return;
    }

    if (this.linesArray.invalid || this.linesArray.length === 0) {
      this.linesArray.markAllAsTouched();
      if (this.isMobile()) {
        this.currentStep.set(2);
      }
      this.saveError.set(
        'Please complete every line with product, lot, quantity, and price.',
      );
      return;
    }

    const rawHeader = this.headerGroup.getRawValue();
    const rawMoney = this.moneyGroup.getRawValue();

    const payload: CreateSalesCasePayload = {
      date: rawHeader.date,
      hospital: rawHeader.hospital,
      patientName: rawHeader.patientName.trim() || undefined,
      patientId: rawHeader.patientId.trim() || undefined,
      doctor: rawHeader.doctor,
      technicians: rawHeader.technicians.map((id) => ({ technician: id })),
      collectedBy: rawHeader.collectedBy,
      note: rawHeader.note.trim() || undefined,
      lines: this.linesArray.controls.map((g) => ({
        product: g.get('product')?.value as string,
        variant: (g.get('variant')?.value as string) || null,
        lot: g.get('lot')?.value as string,
        quantity: Math.round(Number(g.get('quantity')?.value ?? 1)),
        unitPrice: Math.round(Number(g.get('unitPrice')?.value ?? 0)),
      })),
      doctorDiscount: Math.round(Number(rawMoney.doctorDiscount ?? 0)),
      patientPartyLess: Math.round(Number(rawMoney.patientPartyLess ?? 0)),
      hospitalCharge: {
        mode: rawMoney.hospitalChargeMode,
        value: Number(rawMoney.hospitalChargeValue ?? 0),
      },
      specialDiscount: {
        enabled: Boolean(rawMoney.specialDiscountEnabled),
        percent: Boolean(rawMoney.specialDiscountEnabled)
          ? Number(rawMoney.specialDiscountPercent ?? 0)
          : 0,
      },
      doctorPay: Math.round(Number(rawMoney.doctorPay ?? 0)),
      technicianPay: Math.round(Number(rawMoney.technicianPay ?? 0)),
      allowExpiredOverride: this.allowExpiredOverride() || undefined,
      overrideReason: this.allowExpiredOverride()
        ? this.overrideReason().trim()
        : undefined,
    };

    this.saving.set(true);

    const request$ = this.editId()
      ? this.salesCaseService.updateSalesCase(this.editId()!, payload)
      : this.salesCaseService.addSalesCase(payload);

    request$.subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.clearDraftFromSession();
          this.uiService.success(
            res.message ||
              (this.editId() ? 'Sales case updated.' : 'Sales case saved.'),
          );
          this.router.navigate(['/sales/cases']);
        } else {
          this.saveError.set(
            res.message ||
              'Could not save case. Your entries are still filled — please try again.',
          );
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.saveError.set(
          err?.error?.message ||
            'Connection lost or server error. Your entries are still filled — press Save again when ready.',
        );
      },
    });
  }

  discardDraft(): void {
    this.clearDraftFromSession();
    this.draftRestored.set(false);
    this.allowExpiredOverride.set(false);
    this.overrideReason.set('');
    this.linesArray.clear();
    this.linesArray.push(this.createLineGroup());
    this.lineMeta.set([{}]);
    this.form.reset({
      header: {
        date: this.todayIsoDate(),
        hospital: '',
        patientName: '',
        patientId: '',
        doctor: '',
        technicians: [],
        collectedBy: 'company',
        note: '',
      },
      money: {
        doctorDiscount: 0,
        patientPartyLess: 0,
        hospitalChargeMode: 'percent',
        hospitalChargeValue: 0,
        specialDiscountEnabled: false,
        specialDiscountPercent: 0,
        doctorPay: 0,
        technicianPay: 0,
      },
    });
    this.currentStep.set(1);
  }

  goBack(): void {
    this.router.navigate(['/sales/cases']);
  }

  getHeaderError(controlName: 'date' | 'hospital' | 'doctor'): string {
    const ctrl = this.headerGroup.controls[controlName];
    if (!ctrl.errors || (!ctrl.touched && !this.submitted())) {
      return '';
    }
    if (ctrl.errors['required']) {
      switch (controlName) {
        case 'date':
          return 'Please select a case date.';
        case 'hospital':
          return 'Please select a hospital.';
        case 'doctor':
          return 'Please select a consultant doctor.';
      }
    }
    return 'Please check this field.';
  }

  getLineError(index: number, controlName: string): string {
    const ctrl = this.linesArray.at(index)?.get(controlName);
    if (!ctrl?.errors || (!ctrl.touched && !this.submitted())) {
      return '';
    }
    if (ctrl.errors['required']) {
      return 'Required';
    }
    if (ctrl.errors['min']) {
      return controlName === 'quantity' ? 'Min 1' : 'Min 0';
    }
    return 'Invalid';
  }

  lineTotal(index: number): number {
    const group = this.linesArray.at(index);
    const qty = Math.round(Number(group?.get('quantity')?.value ?? 0));
    const price = Math.round(Number(group?.get('unitPrice')?.value ?? 0));
    return Math.max(0, qty) * Math.max(0, price);
  }

  private saveDraftToSession(): void {
    if (typeof sessionStorage === 'undefined') {
      return;
    }
    try {
      const metas = this.lineMeta();
      const draft: SalesCaseDraft = {
        step: this.currentStep(),
        header: this.headerGroup.getRawValue(),
        lines: this.linesArray.controls.map((g, i) => ({
          product: g.get('product')?.value as string,
          variant: g.get('variant')?.value as string,
          lot: g.get('lot')?.value as string,
          quantity: Number(g.get('quantity')?.value ?? 1),
          unitPrice: Number(g.get('unitPrice')?.value ?? 0),
          meta: metas[i],
        })),
        money: this.moneyGroup.getRawValue(),
        allowExpiredOverride: this.allowExpiredOverride(),
        overrideReason: this.overrideReason(),
      };
      sessionStorage.setItem(this.draftStorageKey, JSON.stringify(draft));
    } catch {
      // Ignore storage quota errors
    }
  }

  private restoreDraftFromSession(): void {
    if (typeof sessionStorage === 'undefined') {
      return;
    }
    try {
      const raw = sessionStorage.getItem(this.draftStorageKey);
      if (!raw) {
        return;
      }
      const draft = JSON.parse(raw) as SalesCaseDraft;
      if (!draft?.header || !Array.isArray(draft.lines)) {
        return;
      }

      this.headerGroup.patchValue(draft.header, { emitEvent: false });
      this.linesArray.clear({ emitEvent: false });
      const metas: DraftLineMeta[] = [];
      for (const line of draft.lines) {
        this.linesArray.push(this.createLineGroup(line), { emitEvent: false });
        metas.push(line.meta ?? {});
        if (line.product) {
          this.loadVariantsForProduct(line.product);
        }
      }
      if (this.linesArray.length === 0) {
        this.linesArray.push(this.createLineGroup(), { emitEvent: false });
        metas.push({});
      }
      this.lineMeta.set(metas);
      this.moneyGroup.patchValue(draft.money, { emitEvent: false });
      this.allowExpiredOverride.set(Boolean(draft.allowExpiredOverride));
      this.overrideReason.set(draft.overrideReason ?? '');
      if (draft.step === 1 || draft.step === 2 || draft.step === 3) {
        this.currentStep.set(draft.step);
      }
      this.draftRestored.set(true);
    } catch {
      // Ignore malformed draft
    }
  }

  private clearDraftFromSession(): void {
    if (typeof sessionStorage === 'undefined') {
      return;
    }
    try {
      sessionStorage.removeItem(this.draftStorageKey);
    } catch {
      // Ignore
    }
  }

  private todayIsoDate(): string {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}
