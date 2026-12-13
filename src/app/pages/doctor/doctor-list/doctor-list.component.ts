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
import {
  DoctorHospitalRef,
  DoctorItem,
  FilterDoctorPayload,
} from '../../../interfaces/common/doctor.interface';
import { DoctorService } from '../../../services/common/doctor.service';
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
import { DoctorFormComponent } from '../doctor-form/doctor-form.component';

@Component({
  selector: 'app-doctor-list',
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
  templateUrl: './doctor-list.component.html',
  styleUrl: './doctor-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DoctorListComponent implements OnInit {
  private readonly doctorService = inject(DoctorService);
  private readonly uiService = inject(UiService);
  private readonly dialog = inject(MatDialog);

  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly CheckCircleIcon = CheckCircle2;
  readonly XCircleIcon = XCircle;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<DoctorItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<DoctorItem>['cellTemplate']>;

  readonly rows = signal<DoctorItem[]>([]);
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

  columns: DataTableColumn<DoctorItem>[] = [];

  ngOnInit(): void {
    this.columns = [
      {
        key: 'name',
        label: 'Doctor',
        formatter: (row) => `${row.title ? `${row.title} ` : ''}${row.name}`,
      },
      {
        key: 'speciality',
        label: 'Speciality',
        hideOnMobile: true,
        formatter: (row) => row.speciality || '—',
      },
      {
        key: 'phone',
        label: 'Phone',
        hideOnMobile: true,
        formatter: (row) => row.phone || '—',
      },
      {
        key: 'hospitals',
        label: 'Hospitals',
        hideOnMobile: true,
        formatter: (row) => this.formatHospitals(row.hospitals),
      },
      {
        key: 'defaultCommission',
        label: 'Default commission',
        type: 'money',
        align: 'right',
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

    this.loadDoctors();
  }

  formatHospitals(hospitals: Array<string | DoctorHospitalRef> | undefined): string {
    if (!Array.isArray(hospitals) || hospitals.length === 0) {
      return '—';
    }

    const labels = hospitals
      .map((item) => {
        if (typeof item === 'string') {
          return item;
        }
        return item?.shortName || item?.name || '';
      })
      .filter((label) => label.length > 0);

    if (labels.length === 0) {
      return '—';
    }

    if (labels.length <= 2) {
      return labels.join(', ');
    }

    return `${labels.slice(0, 2).join(', ')} +${labels.length - 2}`;
  }

  onFilterChange(state: FilterRowState): void {
    this.search = state.search.trim();
    this.activeFilter = state.selectValues['active'] ?? '';
    this.currentPage.set(1);
    this.loadDoctors();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadDoctors();
  }

  loadDoctors(): void {
    this.loading.set(true);
    const filter: FilterDoctorPayload = {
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

    this.doctorService.getAllDoctors(filter).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || 'Could not load doctors.');
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error('Could not load doctors.');
      },
    });
  }

  openAddDoctor(): void {
    const ref = this.dialog.open(DoctorFormComponent, {
      width: '640px',
      maxWidth: '94vw',
      autoFocus: false,
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadDoctors();
      }
    });
  }

  openEditDoctor(doctor: DoctorItem): void {
    const ref = this.dialog.open(DoctorFormComponent, {
      data: { doctor },
      width: '640px',
      maxWidth: '94vw',
      autoFocus: false,
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadDoctors();
      }
    });
  }

  toggleDoctorActive(doctor: DoctorItem): void {
    if (doctor.isActive) {
      this.uiService
        .confirm({
          title: 'Deactivate doctor',
          message: `Deactivate ${doctor.title} ${doctor.name}? They will no longer appear in new case entry.`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .subscribe((confirmed) => {
          if (confirmed) {
            this.applySetActive(doctor, false);
          }
        });
      return;
    }

    this.applySetActive(doctor, true);
  }

  private applySetActive(doctor: DoctorItem, isActive: boolean): void {
    this.doctorService.setDoctorActive(doctor._id, isActive).subscribe({
      next: (res) => {
        if (res.success) {
          this.uiService.success(
            res.message ||
              (isActive ? 'Doctor activated.' : 'Doctor deactivated.'),
          );
          this.loadDoctors();
        } else {
          this.uiService.error(
            res.message || 'Could not update doctor status.',
          );
        }
      },
      error: (err) => {
        this.uiService.error(
          err?.error?.message || 'Could not update doctor status.',
        );
      },
    });
  }
}
