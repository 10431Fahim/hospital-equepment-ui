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
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ArrowLeft, LucideAngularModule, Sparkles } from 'lucide-angular';
import { AccountItem } from '../../../interfaces/common/account.interface';
import { DoctorItem } from '../../../interfaces/common/doctor.interface';
import { HospitalItem } from '../../../interfaces/common/hospital.interface';
import {
  CreateSettlementPayload,
  OpenDocumentItem,
  SettlementAllocationInput,
  SettlementPartyType,
  SettlementType,
} from '../../../interfaces/common/settlement.interface';
import { SupplierItem } from '../../../interfaces/common/supplier.interface';
import { TechnicianItem } from '../../../interfaces/common/technician.interface';
import { AccountService } from '../../../services/common/account.service';
import { DoctorService } from '../../../services/common/doctor.service';
import { HospitalService } from '../../../services/common/hospital.service';
import { SettlementService } from '../../../services/common/settlement.service';
import { SupplierService } from '../../../services/common/supplier.service';
import { TechnicianService } from '../../../services/common/technician.service';
import { UiService } from '../../../services/core/ui.service';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  ButtonComponent,
  DateInputComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
  TabsComponent,
} from '../../../shared/ui';
import {
  PAYMENT_METHOD_OPTIONS,
  todayIsoDate,
} from '../../transaction/transaction.utils';
import {
  SETTLEMENT_PARTY_TYPE_LABELS,
  SETTLEMENT_TYPE_LABELS,
  SETTLEMENT_TYPE_TABS,
  getOpenDocDue,
  getOpenDocId,
  getOpenDocNo,
  getOpenDocPaid,
  getOpenDocTotal,
  getOpenDocType,
  partyTypeForSettlementType,
} from '../settlement.utils';

export interface OpenDocAllocationRow {
  documentId: string;
  documentType: string;
  documentNo: string;
  date: string | Date;
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  allocatedAmount: number;
}

type FormControlName =
  | 'party'
  | 'account'
  | 'method'
  | 'date'
  | 'amount'
  | 'reference'
  | 'note';

@Component({
  selector: 'app-settlement-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    LucideAngularModule,
    PageHeaderComponent,
    TabsComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DateInputComponent,
    DateDmyPipe,
    TakaPipe,
  ],
  templateUrl: './settlement-form.component.html',
  styleUrl: './settlement-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettlementFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly accountService = inject(AccountService);
  private readonly hospitalService = inject(HospitalService);
  private readonly supplierService = inject(SupplierService);
  private readonly doctorService = inject(DoctorService);
  private readonly technicianService = inject(TechnicianService);
  private readonly settlementService = inject(SettlementService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly SparklesIcon = Sparkles;

  readonly tabs = SETTLEMENT_TYPE_TABS;
  readonly methodOptions = PAYMENT_METHOD_OPTIONS;

  readonly selectedType = signal<SettlementType>('collect-hospital');
  readonly partyType = computed<SettlementPartyType>(() =>
    partyTypeForSettlementType(this.selectedType()),
  );
  readonly partyLabel = computed(
    () => SETTLEMENT_PARTY_TYPE_LABELS[this.partyType()],
  );
  readonly pageTitle = computed(
    () => SETTLEMENT_TYPE_LABELS[this.selectedType()],
  );

  readonly partyOptions = signal<SelectOption<string>[]>([]);
  readonly loadingParties = signal(false);
  readonly accountOptions = signal<SelectOption<string>[]>([]);
  readonly loadingAccounts = signal(false);

  readonly openDocs = signal<OpenDocAllocationRow[]>([]);
  readonly loadingDocs = signal(false);
  readonly manualAllocation = signal(false);

  readonly saving = signal(false);
  readonly submitted = signal(false);
  readonly amountValue = signal(0);

  private targetDocumentId = '';

  readonly form = this.fb.nonNullable.group({
    party: ['', [Validators.required]],
    account: ['', [Validators.required]],
    method: ['Cash', [Validators.required]],
    date: [todayIsoDate(), [Validators.required]],
    amount: ['', [Validators.required, Validators.min(0.01)]],
    reference: [''],
    note: [''],
  });

  readonly totalDue = computed(() =>
    this.openDocs().reduce((sum, r) => sum + r.dueAmount, 0),
  );

  readonly totalAllocated = computed(() =>
    this.openDocs().reduce((sum, r) => sum + (Number(r.allocatedAmount) || 0), 0),
  );

  readonly advanceAmount = computed(() =>
    Math.max(0, this.roundMoney(this.amountValue() - this.totalAllocated())),
  );

  readonly allocationExceedsAmount = computed(
    () => this.totalAllocated() > this.amountValue() + 0.001,
  );

  ngOnInit(): void {
    const qp = this.route.snapshot.queryParamMap;
    const rawType = qp.get('type') as SettlementType | null;
    if (
      rawType &&
      [
        'collect-hospital',
        'pay-supplier',
        'pay-doctor',
        'pay-technician',
      ].includes(rawType)
    ) {
      this.selectedType.set(rawType);
    }

    const partyId = qp.get('partyId') || '';
    this.targetDocumentId = qp.get('documentId') || '';

    this.loadAccounts();
    this.loadParties(this.partyType(), partyId);

    this.form.controls.party.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((id) => {
        this.manualAllocation.set(false);
        if (id) {
          this.loadOpenDocuments(this.partyType(), id);
        } else {
          this.openDocs.set([]);
        }
      });

    this.form.controls.amount.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((val) => {
        const num = Number(val);
        const clean = Number.isFinite(num) && num > 0 ? this.roundMoney(num) : 0;
        this.amountValue.set(clean);
        if (!this.manualAllocation()) {
          this.applyAutoAllocation(clean);
        }
      });
  }

  onTypeChange(tabId: string): void {
    const nextType = tabId as SettlementType;
    if (nextType === this.selectedType()) return;

    this.selectedType.set(nextType);
    this.targetDocumentId = '';
    this.manualAllocation.set(false);
    this.openDocs.set([]);
    this.form.patchValue({ party: '', amount: '' });
    this.amountValue.set(0);
    this.submitted.set(false);
    this.loadParties(partyTypeForSettlementType(nextType));
  }

  autoAllocateOldestFirst(): void {
    this.manualAllocation.set(false);
    this.applyAutoAllocation(this.amountValue());
  }

  onRowAllocationChange(index: number, rawValue: string | number): void {
    this.manualAllocation.set(true);
    const num = Number(rawValue);
    const rows = [...this.openDocs()];
    const row = rows[index];
    if (!row) return;

    const clean =
      Number.isFinite(num) && num > 0
        ? Math.min(row.dueAmount, this.roundMoney(num))
        : 0;
    rows[index] = { ...row, allocatedAmount: clean };
    this.openDocs.set(rows);
  }

  fieldError(name: FormControlName): string {
    const ctrl = this.form.controls[name];
    if (!this.submitted() && !ctrl.touched) {
      return '';
    }
    if (ctrl.hasError('required')) {
      if (name === 'party') return `Select a ${this.partyLabel().toLowerCase()}.`;
      if (name === 'account') return 'Select an account.';
      if (name === 'method') return 'Select a payment method.';
      if (name === 'date') return 'Date is required.';
      if (name === 'amount') return 'Enter a valid amount.';
    }
    if (ctrl.hasError('min')) {
      return 'Amount must be greater than zero.';
    }
    return '';
  }

  submit(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();

    if (this.form.invalid || this.saving()) {
      return;
    }

    if (this.allocationExceedsAmount()) {
      this.uiService.error(
        'Total allocated amount cannot exceed the payment amount.',
      );
      return;
    }

    const raw = this.form.getRawValue();
    const amount = this.roundMoney(Number(raw.amount));
    const allocations: SettlementAllocationInput[] = this.openDocs()
      .filter((r) => r.allocatedAmount > 0)
      .map((r) => ({
        documentId: r.documentId,
        documentType: r.documentType,
        documentNo: r.documentNo,
        allocatedAmount: this.roundMoney(r.allocatedAmount),
      }));

    const payload: CreateSettlementPayload = {
      type: this.selectedType(),
      partyType: this.partyType(),
      party: raw.party,
      account: raw.account,
      method: raw.method,
      date: raw.date,
      amount,
      reference: raw.reference.trim() || undefined,
      note: raw.note.trim() || undefined,
      allocations,
      advanceAmount: this.advanceAmount(),
    };

    this.saving.set(true);
    this.settlementService
      .createSettlement(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success) {
            this.uiService.success('Settlement recorded.');
            if (res.data?._id) {
              void this.router.navigate([
                '/money/collections-payments',
                res.data._id,
              ]);
            } else {
              void this.router.navigate(['/money/collections-payments']);
            }
          } else {
            this.uiService.error(
              res.message || 'Could not record settlement.',
            );
          }
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not record settlement.',
          );
        },
      });
  }

  goBack(): void {
    void this.router.navigate(['/money/collections-payments']);
  }

  private loadAccounts(): void {
    this.loadingAccounts.set(true);
    this.accountService
      .getAllAccounts({ isActive: true, pageSize: 100 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingAccounts.set(false);
          const accounts: AccountItem[] = res.data ?? [];
          this.accountOptions.set(
            accounts.map((a) => ({
              label: a.name,
              value: a._id,
            })),
          );
          if (!this.form.controls.account.value && accounts.length === 1) {
            this.form.controls.account.setValue(accounts[0]._id);
          }
        },
        error: () => {
          this.loadingAccounts.set(false);
        },
      });
  }

  private loadParties(
    partyType: SettlementPartyType,
    preselectId = '',
  ): void {
    this.loadingParties.set(true);
    this.partyOptions.set([]);

    const done = (options: SelectOption<string>[]) => {
      this.loadingParties.set(false);
      this.partyOptions.set(options);
      if (preselectId && options.some((o) => o.value === preselectId)) {
        this.form.controls.party.setValue(preselectId);
      }
    };

    const fail = () => {
      this.loadingParties.set(false);
      this.uiService.error(`Could not load ${partyType} list.`);
    };

    if (partyType === 'hospital') {
      this.hospitalService
        .getAllHospitals({ isActive: true, pageSize: 200 })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res) =>
            done(
              (res.data ?? []).map((h: HospitalItem) => ({
                label: h.shortName ? `${h.name} (${h.shortName})` : h.name,
                value: h._id,
              })),
            ),
          error: fail,
        });
    } else if (partyType === 'supplier') {
      this.supplierService
        .getAllSuppliers({ isActive: true, pageSize: 200 })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res) =>
            done(
              (res.data ?? []).map((s: SupplierItem) => ({
                label: s.name,
                value: s._id,
              })),
            ),
          error: fail,
        });
    } else if (partyType === 'doctor') {
      this.doctorService
        .getAllDoctors({ isActive: true, pageSize: 200 })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res) =>
            done(
              (res.data ?? []).map((d: DoctorItem) => ({
                label: d.title ? `${d.name} (${d.title})` : d.name,
                value: d._id,
              })),
            ),
          error: fail,
        });
    } else {
      this.technicianService
        .getAllTechnicians({ isActive: true, pageSize: 200 })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res) =>
            done(
              (res.data ?? []).map((t: TechnicianItem) => ({
                label: t.name,
                value: t._id,
              })),
            ),
          error: fail,
        });
    }
  }

  private loadOpenDocuments(
    partyType: SettlementPartyType,
    partyId: string,
  ): void {
    this.loadingDocs.set(true);
    this.settlementService
      .getOpenDocuments(partyType, partyId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loadingDocs.set(false);
          const rawDocs: OpenDocumentItem[] = res.data ?? [];
          const mapped: OpenDocAllocationRow[] = rawDocs
            .map((d) => ({
              documentId: getOpenDocId(d),
              documentType: getOpenDocType(d, partyType),
              documentNo: getOpenDocNo(d),
              date: d.date,
              totalAmount: getOpenDocTotal(d),
              paidAmount: getOpenDocPaid(d),
              dueAmount: getOpenDocDue(d),
              allocatedAmount: 0,
            }))
            .filter((r) => r.documentId && r.dueAmount > 0)
            .sort(
              (a, b) =>
                new Date(a.date).getTime() - new Date(b.date).getTime(),
            );

          this.openDocs.set(mapped);

          if (this.targetDocumentId) {
            const idx = mapped.findIndex(
              (r) => r.documentId === this.targetDocumentId,
            );
            this.targetDocumentId = '';
            if (idx >= 0 && !this.amountValue()) {
              const targetDue = mapped[idx].dueAmount;
              this.manualAllocation.set(true);
              this.form.controls.amount.setValue(String(targetDue));
              this.amountValue.set(targetDue);
              const updated = mapped.map((r, i) =>
                i === idx ? { ...r, allocatedAmount: targetDue } : r,
              );
              this.openDocs.set(updated);
              return;
            }
          }

          if (this.amountValue() > 0 && !this.manualAllocation()) {
            this.applyAutoAllocation(this.amountValue());
          }
        },
        error: () => {
          this.loadingDocs.set(false);
          this.openDocs.set([]);
          this.uiService.error('Could not load open documents for this party.');
        },
      });
  }

  private applyAutoAllocation(amount: number): void {
    let remaining = Math.max(0, amount);
    const updated = this.openDocs().map((row) => {
      if (remaining <= 0) {
        return { ...row, allocatedAmount: 0 };
      }
      const alloc = this.roundMoney(Math.min(row.dueAmount, remaining));
      remaining = this.roundMoney(remaining - alloc);
      return { ...row, allocatedAmount: alloc };
    });
    this.openDocs.set(updated);
  }

  private roundMoney(val: number): number {
    return Math.round((val + Number.EPSILON) * 100) / 100;
  }
}
