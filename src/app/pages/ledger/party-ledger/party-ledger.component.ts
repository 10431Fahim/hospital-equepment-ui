import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  Clock,
  ExternalLink,
  LucideAngularModule,
  Printer,
} from 'lucide-angular';
import { formatTaka } from '../../../core/utils/money.util';
import {
  LEDGER_PARTY_TYPES,
  LedgerDocumentModule,
  LedgerEntryItem,
  LedgerEntryType,
  LedgerPartyType,
  PartyStatementResult,
} from '../../../interfaces/common/ledger.interface';
import { DoctorService } from '../../../services/common/doctor.service';
import { HospitalService } from '../../../services/common/hospital.service';
import { LedgerService } from '../../../services/common/ledger.service';
import { SupplierService } from '../../../services/common/supplier.service';
import { TechnicianService } from '../../../services/common/technician.service';
import { UiService } from '../../../services/core/ui.service';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  BadgeTone,
  ButtonComponent,
  DataTableColumn,
  DataTableComponent,
  DateInputComponent,
  EmptyStateComponent,
  PageHeaderComponent,
  SelectComponent,
  SelectOption,
  TabItem,
  TabsComponent,
} from '../../../shared/ui';

type LedgerViewMode = 'ledger' | 'statement';

const PARTY_TYPE_OPTIONS: SelectOption<LedgerPartyType>[] = [
  { label: 'Hospital', value: 'hospital' },
  { label: 'Supplier', value: 'supplier' },
  { label: 'Doctor', value: 'doctor' },
  { label: 'Technician', value: 'technician' },
];

const ENTRY_TYPE_LABELS: Record<LedgerEntryType, string> = {
  case: 'Sales case',
  'credit-note': 'Credit note',
  collection: 'Collection',
  'purchase-receipt': 'Purchase receipt',
  'purchase-return': 'Purchase return',
  payment: 'Payment',
  'case-pay': 'Case pay',
};

const ENTRY_TYPE_TONES: Record<LedgerEntryType, BadgeTone> = {
  case: 'accent',
  'credit-note': 'warning',
  collection: 'positive',
  'purchase-receipt': 'accent',
  'purchase-return': 'warning',
  payment: 'positive',
  'case-pay': 'neutral',
};

@Component({
  selector: 'app-party-ledger',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    DateInputComponent,
    SelectComponent,
    TabsComponent,
    DataTableComponent,
    EmptyStateComponent,
    BadgeComponent,
    TakaPipe,
    DateDmyPipe,
  ],
  templateUrl: './party-ledger.component.html',
  styleUrl: './party-ledger.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PartyLedgerComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly ledgerService = inject(LedgerService);
  private readonly hospitalService = inject(HospitalService);
  private readonly supplierService = inject(SupplierService);
  private readonly doctorService = inject(DoctorService);
  private readonly technicianService = inject(TechnicianService);
  private readonly uiService = inject(UiService);

  readonly ClockIcon = Clock;
  readonly PrinterIcon = Printer;
  readonly ExternalLinkIcon = ExternalLink;

  @ViewChild('typeTpl', { static: true })
  typeTpl!: NonNullable<DataTableColumn<LedgerEntryItem>['cellTemplate']>;

  @ViewChild('refTpl', { static: true })
  refTpl!: NonNullable<DataTableColumn<LedgerEntryItem>['cellTemplate']>;

  @ViewChild('debitTpl', { static: true })
  debitTpl!: NonNullable<DataTableColumn<LedgerEntryItem>['cellTemplate']>;

  @ViewChild('creditTpl', { static: true })
  creditTpl!: NonNullable<DataTableColumn<LedgerEntryItem>['cellTemplate']>;

  @ViewChild('runningTpl', { static: true })
  runningTpl!: NonNullable<DataTableColumn<LedgerEntryItem>['cellTemplate']>;

  readonly partyTypeOptions = PARTY_TYPE_OPTIONS;
  readonly viewTabs: TabItem[] = [
    { id: 'ledger', label: 'Ledger' },
    { id: 'statement', label: 'Statement view' },
  ];

  selectedPartyType: LedgerPartyType = 'hospital';
  selectedPartyId = '';
  fromDate = this.firstDayOfMonthIso();
  toDate = this.todayIso();
  activeView: LedgerViewMode = 'ledger';

  readonly partyOptions = signal<SelectOption<string>[]>([]);
  readonly partiesLoading = signal(false);
  readonly loading = signal(false);
  readonly statement = signal<PartyStatementResult | null>(null);

  columns: DataTableColumn<LedgerEntryItem>[] = [];

  ngOnInit(): void {
    this.buildColumns();

    const qp = this.route.snapshot.queryParamMap;
    const qpType = qp.get('partyType') as LedgerPartyType | null;
    if (qpType && LEDGER_PARTY_TYPES.includes(qpType)) {
      this.selectedPartyType = qpType;
    }
    const qpPartyId = qp.get('partyId') || '';
    const qpFrom = qp.get('from');
    const qpTo = qp.get('to');
    const qpView = qp.get('view');

    if (qpFrom !== null) {
      this.fromDate = qpFrom;
    }
    if (qpTo !== null) {
      this.toDate = qpTo;
    }
    if (qpView === 'statement' || qpView === 'ledger') {
      this.activeView = qpView;
    }

    this.loadParties(qpPartyId);
  }

  private buildColumns(): void {
    this.columns = [
      { key: 'date', label: 'Date', type: 'date' },
      {
        key: 'entryType',
        label: 'Type',
        cellTemplate: this.typeTpl,
      },
      {
        key: 'referenceNo',
        label: 'Document',
        cellTemplate: this.refTpl,
      },
      {
        key: 'description',
        label: 'Description',
        hideOnMobile: true,
        formatter: (row) => row.description || '—',
      },
      {
        key: 'debit',
        label: 'Debit',
        type: 'money',
        align: 'right',
        cellTemplate: this.debitTpl,
      },
      {
        key: 'credit',
        label: 'Credit',
        type: 'money',
        align: 'right',
        cellTemplate: this.creditTpl,
      },
      {
        key: 'runningBalance',
        label: 'Balance',
        type: 'money',
        align: 'right',
        cellTemplate: this.runningTpl,
      },
    ];
  }

  onPartyTypeChange(): void {
    this.selectedPartyId = '';
    this.statement.set(null);
    this.loadParties();
  }

  onViewTabChange(tabId: string): void {
    if (tabId === 'ledger' || tabId === 'statement') {
      this.activeView = tabId;
    }
  }

  setThisMonth(): void {
    this.fromDate = this.firstDayOfMonthIso();
    this.toDate = this.todayIso();
    this.loadLedger();
  }

  setLast30Days(): void {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - 29);
    this.fromDate = this.toIsoDate(start);
    this.toDate = this.toIsoDate(end);
    this.loadLedger();
  }

  setAllDates(): void {
    this.fromDate = '';
    this.toDate = '';
    this.loadLedger();
  }

  printStatement(): void {
    window.print();
  }

  goToAging(): void {
    this.router.navigate(['/money/aging']);
  }

  getEntryTypeLabel(type: LedgerEntryType): string {
    return ENTRY_TYPE_LABELS[type] || type;
  }

  getEntryTypeTone(type: LedgerEntryType): BadgeTone {
    return ENTRY_TYPE_TONES[type] || 'neutral';
  }

  getDocumentRoute(entry: LedgerEntryItem): string[] | null {
    const mod: LedgerDocumentModule = entry.documentModule;
    if (!entry.documentId) {
      return null;
    }
    switch (mod) {
      case 'sales-case':
        return ['/sales/cases', entry.documentId];
      case 'sales-return':
        return ['/sales/returns'];
      case 'purchase-receipt':
        return ['/purchase/receipts', entry.documentId];
      case 'purchase-return':
        return ['/purchase/returns'];
      case 'settlement':
        return ['/money/collections-payments', entry.documentId];
      default:
        return null;
    }
  }

  formatTakaValue(value: number): string {
    return formatTaka(value);
  }

  loadLedger(): void {
    if (!this.selectedPartyId) {
      this.statement.set(null);
      return;
    }

    this.loading.set(true);
    this.ledgerService
      .getPartyStatement({
        partyType: this.selectedPartyType,
        partyId: this.selectedPartyId,
        from: this.fromDate || undefined,
        to: this.toDate || undefined,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            this.statement.set(res.data);
          } else {
            this.statement.set(null);
            this.uiService.error(
              res.message || 'Failed to load party ledger',
            );
          }
        },
        error: (err) => {
          this.loading.set(false);
          this.statement.set(null);
          this.uiService.error(
            err?.error?.message || 'Failed to load party ledger',
          );
        },
      });
  }

  private loadParties(preselectId = ''): void {
    this.partiesLoading.set(true);
    const filter = { page: 1, pageSize: 500 };

    const handleResult = (
      items: Array<{ _id: string; name: string; phone?: string }>,
    ) => {
      this.partiesLoading.set(false);
      const opts: SelectOption<string>[] = items.map((item) => ({
        value: item._id,
        label: item.phone ? `${item.name} (${item.phone})` : item.name,
      }));
      this.partyOptions.set(opts);

      if (preselectId && opts.some((o) => o.value === preselectId)) {
        this.selectedPartyId = preselectId;
      } else if (opts.length > 0 && !this.selectedPartyId) {
        this.selectedPartyId = opts[0].value;
      }

      if (this.selectedPartyId) {
        this.loadLedger();
      } else {
        this.statement.set(null);
      }
    };

    const handleError = () => {
      this.partiesLoading.set(false);
      this.partyOptions.set([]);
      this.uiService.error('Failed to load parties');
    };

    switch (this.selectedPartyType) {
      case 'hospital':
        this.hospitalService
          .getAllHospitals(filter)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => handleResult(res.data || []),
            error: handleError,
          });
        break;
      case 'supplier':
        this.supplierService
          .getAllSuppliers(filter)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => handleResult(res.data || []),
            error: handleError,
          });
        break;
      case 'doctor':
        this.doctorService
          .getAllDoctors(filter)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => handleResult(res.data || []),
            error: handleError,
          });
        break;
      case 'technician':
        this.technicianService
          .getAllTechnicians(filter)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => handleResult(res.data || []),
            error: handleError,
          });
        break;
    }
  }

  private todayIso(): string {
    return this.toIsoDate(new Date());
  }

  private firstDayOfMonthIso(): string {
    const now = new Date();
    return this.toIsoDate(new Date(now.getFullYear(), now.getMonth(), 1));
  }

  private toIsoDate(d: Date): string {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
