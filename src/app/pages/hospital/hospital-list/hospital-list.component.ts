import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import {
  CheckCircle2,
  LucideAngularModule,
  Pencil,
  Plus,
  XCircle,
} from 'lucide-angular';
import { formatTaka } from '../../../core/utils/money.util';
import {
  FilterHospitalPayload,
  HospitalItem,
} from '../../../interfaces/common/hospital.interface';
import { HospitalService } from '../../../services/common/hospital.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import {
  BadgeComponent,
  ButtonComponent,
  DataTableColumn,
  DataTableComponent,
  FilterRowComponent,
  FilterRowState,
  FilterSelectConfig,
  PageChangeEvent,
  PageHeaderComponent,
  PaginationComponent,
} from '../../../shared/ui';
import { HospitalFormComponent } from '../hospital-form/hospital-form.component';

@Component({
  selector: 'app-hospital-list',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    LucideAngularModule,
    CanDirective,
    PageHeaderComponent,
    ButtonComponent,
    FilterRowComponent,
    DataTableComponent,
    PaginationComponent,
    BadgeComponent,
  ],
  templateUrl: './hospital-list.component.html',
  styleUrl: './hospital-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HospitalListComponent implements OnInit {
  private readonly hospitalService = inject(HospitalService);
  private readonly uiService = inject(UiService);
  private readonly dialog = inject(MatDialog);

  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly CheckCircleIcon = CheckCircle2;
  readonly XCircleIcon = XCircle;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<HospitalItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<HospitalItem>['cellTemplate']>;

  readonly rows = signal<HospitalItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);

  private search = '';
  private activeFilter = '';

  readonly filterSelects: FilterSelectConfig[] = [
    {
      key: 'active',
      label: 'Status',
      placeholder: 'All',
      options: [
        { label: 'All', value: '' },
        { label: 'Active', value: 'true' },
        { label: 'Inactive', value: 'false' },
      ],
    },
  ];

  columns: DataTableColumn<HospitalItem>[] = [];

  ngOnInit(): void {
    this.columns = [
      { key: 'name', label: 'Hospital' },
      {
        key: 'shortName',
        label: 'Short name',
        hideOnMobile: true,
        formatter: (row) => row.shortName || '—',
      },
      {
        key: 'phone',
        label: 'Phone',
        hideOnMobile: true,
        formatter: (row) => row.phone || '—',
      },
      {
        key: 'contactPerson',
        label: 'Contact person',
        hideOnMobile: true,
        formatter: (row) => row.contactPerson || '—',
      },
      {
        key: 'defaultChargeValue',
        label: 'Default rule',
        formatter: (row) => this.formatChargeRule(row),
      },
      {
        key: 'openingBalance',
        label: 'Opening balance',
        type: 'money',
        align: 'right',
      },
      {
        key: 'isActive',
        label: 'Status',
        cellTemplate: this.statusTpl,
      },
      {
        key: 'actions',
        label: 'Actions',
        align: 'right',
        cellTemplate: this.actionsTpl,
      },
    ];

    this.loadHospitals();
  }

  formatChargeRule(row: HospitalItem): string {
    const base =
      row.defaultChargeType === 'fixed'
        ? `${formatTaka(row.defaultChargeValue)} fixed`
        : `${row.defaultChargeValue ?? 0}%`;

    if (row.hasSpecialDiscount && (row.specialDiscountPercent ?? 0) > 0) {
      return `${base} + ${row.specialDiscountPercent}% special`;
    }
    return base;
  }

  onFilterChange(state: FilterRowState): void {
    this.search = state.search.trim();
    this.activeFilter = state.selectValues['active'] ?? '';
    this.currentPage.set(1);
    this.loadHospitals();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadHospitals();
  }

  loadHospitals(): void {
    this.loading.set(true);
    const filter: FilterHospitalPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };

    if (this.search) {
      filter.search = this.search;
    }
    if (this.activeFilter === 'true') {
      filter.isActive = true;
    } else if (this.activeFilter === 'false') {
      filter.isActive = false;
    }

    this.hospitalService.getAllHospitals(filter).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || 'Could not load hospitals.');
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error('Could not load hospitals.');
      },
    });
  }

  openAddHospital(): void {
    const ref = this.dialog.open(HospitalFormComponent, {
      width: '640px',
      maxWidth: '94vw',
      autoFocus: false,
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadHospitals();
      }
    });
  }

  openEditHospital(hospital: HospitalItem): void {
    const ref = this.dialog.open(HospitalFormComponent, {
      data: { hospital },
      width: '640px',
      maxWidth: '94vw',
      autoFocus: false,
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadHospitals();
      }
    });
  }

  toggleHospitalActive(hospital: HospitalItem): void {
    if (hospital.isActive) {
      this.uiService
        .confirm({
          title: 'Deactivate hospital',
          message: `Deactivate ${hospital.name}? It will no longer appear in new case entry.`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .subscribe((confirmed) => {
          if (confirmed) {
            this.applySetActive(hospital, false);
          }
        });
      return;
    }

    this.applySetActive(hospital, true);
  }

  private applySetActive(hospital: HospitalItem, isActive: boolean): void {
    this.hospitalService.setHospitalActive(hospital._id, isActive).subscribe({
      next: (res) => {
        if (res.success) {
          this.uiService.success(
            res.message ||
              (isActive ? 'Hospital activated.' : 'Hospital deactivated.'),
          );
          this.loadHospitals();
        } else {
          this.uiService.error(
            res.message || 'Could not update hospital status.',
          );
        }
      },
      error: (err) => {
        this.uiService.error(
          err?.error?.message || 'Could not update hospital status.',
        );
      },
    });
  }
}
