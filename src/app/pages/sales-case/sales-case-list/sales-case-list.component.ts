import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router } from '@angular/router';
import {
  AlertTriangle,
  Eye,
  LucideAngularModule,
  Pencil,
  Plus,
  XCircle,
} from 'lucide-angular';
import { forkJoin } from 'rxjs';
import { formatDateDMY, formatTaka } from '../../../core/utils/money.util';
import { DoctorItem } from '../../../interfaces/common/doctor.interface';
import { HospitalItem } from '../../../interfaces/common/hospital.interface';
import { ProductItem } from '../../../interfaces/common/product.interface';
import {
  FilterSalesCasePayload,
  SalesCaseItem,
  SalesCaseStatus,
} from '../../../interfaces/common/sales-case.interface';
import { TechnicianItem } from '../../../interfaces/common/technician.interface';
import { DoctorService } from '../../../services/common/doctor.service';
import { HospitalService } from '../../../services/common/hospital.service';
import { ProductService } from '../../../services/common/product.service';
import { SalesCaseService } from '../../../services/common/sales-case.service';
import { TechnicianService } from '../../../services/common/technician.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import {
  BadgeComponent,
  ButtonComponent,
  DataTableColumn,
  DataTableComponent,
  DateRangePreset,
  FilterRowComponent,
  FilterRowState,
  FilterSelectConfig,
  InputComponent,
  PageChangeEvent,
  PageHeaderComponent,
  PaginationComponent,
} from '../../../shared/ui';
import {
  SalesCaseCancelDialogComponent,
  SalesCaseCancelDialogResult,
} from '../sales-case-cancel-dialog/sales-case-cancel-dialog.component';
import {
  canCancelSalesCase,
  canEditSalesCase,
  getCaseDoctorName,
  getCaseHospitalName,
  getCaseNo,
  getCasePaymentStatus,
  getCaseWarningLabel,
} from '../sales-case.utils';

@Component({
  selector: 'app-sales-case-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    LucideAngularModule,
    CanDirective,
    PageHeaderComponent,
    ButtonComponent,
    FilterRowComponent,
    InputComponent,
    DataTableComponent,
    PaginationComponent,
    BadgeComponent,
  ],
  templateUrl: './sales-case-list.component.html',
  styleUrl: './sales-case-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesCaseListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly salesCaseService = inject(SalesCaseService);
  private readonly hospitalService = inject(HospitalService);
  private readonly doctorService = inject(DoctorService);
  private readonly technicianService = inject(TechnicianService);
  private readonly productService = inject(ProductService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly EyeIcon = Eye;
  readonly PencilIcon = Pencil;
  readonly XCircleIcon = XCircle;
  readonly AlertTriangleIcon = AlertTriangle;

  @ViewChild('caseNoTpl', { static: true })
  caseNoTpl!: NonNullable<DataTableColumn<SalesCaseItem>['cellTemplate']>;

  @ViewChild('patientTpl', { static: true })
  patientTpl!: NonNullable<DataTableColumn<SalesCaseItem>['cellTemplate']>;

  @ViewChild('collectedTpl', { static: true })
  collectedTpl!: NonNullable<DataTableColumn<SalesCaseItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<SalesCaseItem>['cellTemplate']>;

  readonly rows = signal<SalesCaseItem[]>([]);
  readonly hospitals = signal<HospitalItem[]>([]);
  readonly doctors = signal<DoctorItem[]>([]);
  readonly technicians = signal<TechnicianItem[]>([]);
  readonly products = signal<ProductItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);

  lotNumberFilter = '';
  onlyWithWarnings = false;

  private search = '';
  private hospitalFilter = '';
  private doctorFilter = '';
  private technicianFilter = '';
  private productFilter = '';
  private statusFilter = '';
  private startDate = '';
  private endDate = '';

  readonly datePresets: DateRangePreset[] = [
    {
      id: 'today',
      label: 'Today',
      from: this.toIsoDate(new Date()),
      to: this.toIsoDate(new Date()),
    },
    {
      id: 'this-month',
      label: 'This month',
      from: this.toIsoDate(
        new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      ),
      to: this.toIsoDate(new Date()),
    },
  ];

  readonly filterSelects = computed<FilterSelectConfig[]>(() => [
    {
      key: 'hospital',
      label: 'Hospital',
      placeholder: 'All hospitals',
      options: [...this.hospitals()]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((h) => ({ value: h._id, label: h.shortName || h.name })),
    },
    {
      key: 'doctor',
      label: 'Doctor',
      placeholder: 'All doctors',
      options: [...this.doctors()]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((d) => ({ value: d._id, label: d.name })),
    },
    {
      key: 'technician',
      label: 'Technician',
      placeholder: 'All technicians',
      options: [...this.technicians()]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((t) => ({ value: t._id, label: t.name })),
    },
    {
      key: 'product',
      label: 'Product',
      placeholder: 'All products',
      options: [...this.products()]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((p) => ({ value: p._id, label: p.name })),
    },
    {
      key: 'status',
      label: 'Status',
      placeholder: 'All statuses',
      options: [
        { value: 'posted', label: 'Posted' },
        { value: 'cancelled', label: 'Cancelled' },
      ],
    },
  ]);

  readonly columns = computed<DataTableColumn<SalesCaseItem>[]>(() => [
    {
      key: 'caseNo',
      label: 'Case no',
      cellTemplate: this.caseNoTpl,
      width: '130px',
    },
    {
      key: 'date',
      label: 'Date',
      accessor: (row) => formatDateDMY(row.date),
      width: '108px',
    },
    {
      key: 'hospital',
      label: 'Hospital',
      accessor: (row) => getCaseHospitalName(row),
    },
    {
      key: 'patient',
      label: 'Patient',
      cellTemplate: this.patientTpl,
    },
    {
      key: 'doctor',
      label: 'Doctor',
      accessor: (row) => getCaseDoctorName(row),
    },
    {
      key: 'officeAmount',
      label: 'Amount',
      align: 'right',
      numeric: true,
      accessor: (row) => formatTaka(row.officeAmount ?? 0),
      width: '124px',
    },
    {
      key: 'collected',
      label: 'Collected',
      cellTemplate: this.collectedTpl,
      width: '115px',
    },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      cellTemplate: this.actionsTpl,
      width: '136px',
    },
  ]);

  readonly canCreate = computed(() =>
    this.permissionService.can('cases', 'create'),
  );
  readonly canEditPerm = computed(() =>
    this.permissionService.can('cases', 'edit'),
  );
  readonly canCancelPerm = computed(() =>
    this.permissionService.can('cases', 'cancel'),
  );

  readonly getCaseNo = getCaseNo;
  readonly getCasePaymentStatus = getCasePaymentStatus;
  readonly getCaseWarningLabel = getCaseWarningLabel;
  readonly canEditSalesCase = canEditSalesCase;
  readonly canCancelSalesCase = canCancelSalesCase;

  ngOnInit(): void {
    this.loadReferenceData();
    this.loadCases();
  }

  private loadReferenceData(): void {
    forkJoin({
      hospitals: this.hospitalService.getAllHospitals({ page: 1, pageSize: 200 }),
      doctors: this.doctorService.getAllDoctors({ page: 1, pageSize: 200 }),
      technicians: this.technicianService.getAllTechnicians({
        page: 1,
        pageSize: 200,
      }),
      products: this.productService.getAllProducts({ page: 1, pageSize: 200 }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ hospitals, doctors, technicians, products }) => {
          this.hospitals.set(hospitals.data ?? []);
          this.doctors.set(doctors.data ?? []);
          this.technicians.set(technicians.data ?? []);
          this.products.set(products.data ?? []);
        },
        error: () => {
          // Reference filter dropdowns are optional; list still works.
        },
      });
  }

  loadCases(): void {
    this.loading.set(true);
    const filter: FilterSalesCasePayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };
    if (this.search.trim()) filter.search = this.search.trim();
    if (this.hospitalFilter) filter.hospital = this.hospitalFilter;
    if (this.doctorFilter) filter.doctor = this.doctorFilter;
    if (this.technicianFilter) filter.technician = this.technicianFilter;
    if (this.productFilter) filter.product = this.productFilter;
    if (this.lotNumberFilter.trim()) {
      filter.lotNumber = this.lotNumberFilter.trim();
    }
    if (this.statusFilter) filter.status = this.statusFilter as SalesCaseStatus;
    if (this.onlyWithWarnings) filter.hasWarning = true;
    if (this.startDate) filter.startDate = this.startDate;
    if (this.endDate) filter.endDate = this.endDate;

    this.salesCaseService
      .getAllSalesCases(filter)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? res.data?.length ?? 0);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load sales cases.');
        },
      });
  }

  onFiltersChange(state: FilterRowState): void {
    this.search = state.search;
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.hospitalFilter = state.selectValues['hospital'] ?? '';
    this.doctorFilter = state.selectValues['doctor'] ?? '';
    this.technicianFilter = state.selectValues['technician'] ?? '';
    this.productFilter = state.selectValues['product'] ?? '';
    this.statusFilter = state.selectValues['status'] ?? '';
    this.currentPage.set(1);
    this.loadCases();
  }

  onExtraFilterChange(): void {
    this.currentPage.set(1);
    this.loadCases();
  }

  onClearFilters(): void {
    this.search = '';
    this.startDate = '';
    this.endDate = '';
    this.hospitalFilter = '';
    this.doctorFilter = '';
    this.technicianFilter = '';
    this.productFilter = '';
    this.statusFilter = '';
    this.lotNumberFilter = '';
    this.onlyWithWarnings = false;
    this.currentPage.set(1);
    this.loadCases();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadCases();
  }

  openNew(): void {
    this.router.navigate(['/sales/cases/new']);
  }

  openDetail(row: SalesCaseItem): void {
    this.router.navigate(['/sales/cases', row._id]);
  }

  openEdit(row: SalesCaseItem): void {
    this.router.navigate(['/sales/cases', row._id, 'edit']);
  }

  cancelCase(row: SalesCaseItem): void {
    const dialogRef = this.dialog.open<
      SalesCaseCancelDialogComponent,
      { itemLabel: string; subtitle?: string },
      SalesCaseCancelDialogResult
    >(SalesCaseCancelDialogComponent, {
      data: {
        itemLabel: getCaseNo(row),
        subtitle: getCaseHospitalName(row),
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (!result?.reason) return;
        this.salesCaseService
          .cancelSalesCase(row._id, result.reason)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success) {
                this.uiService.success('Sales case cancelled.');
                this.loadCases();
              } else {
                this.uiService.error(res.message || 'Could not cancel case.');
              }
            },
            error: (err) => {
              this.uiService.error(
                err?.error?.message || 'Could not cancel case.',
              );
            },
          });
      });
  }

  private toIsoDate(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}
