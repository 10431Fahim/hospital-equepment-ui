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
  FilterTechnicianPayload,
  TechnicianItem,
} from '../../../interfaces/common/technician.interface';
import { TechnicianService } from '../../../services/common/technician.service';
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
import { TechnicianFormComponent } from '../technician-form/technician-form.component';

@Component({
  selector: 'app-technician-list',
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
  templateUrl: './technician-list.component.html',
  styleUrl: './technician-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechnicianListComponent implements OnInit {
  private readonly technicianService = inject(TechnicianService);
  private readonly uiService = inject(UiService);
  private readonly dialog = inject(MatDialog);

  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly CheckCircleIcon = CheckCircle2;
  readonly XCircleIcon = XCircle;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<TechnicianItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<TechnicianItem>['cellTemplate']>;

  readonly rows = signal<TechnicianItem[]>([]);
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

  columns: DataTableColumn<TechnicianItem>[] = [];

  ngOnInit(): void {
    this.columns = [
      {
        key: 'name',
        label: 'Technician',
      },
      {
        key: 'phone',
        label: 'Phone',
        hideOnMobile: true,
        formatter: (row) => row.phone || '—',
      },
      {
        key: 'defaultPay',
        label: 'Default pay',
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

    this.loadTechnicians();
  }

  onFilterChange(state: FilterRowState): void {
    this.search = state.search.trim();
    this.activeFilter = state.selectValues['active'] ?? '';
    this.currentPage.set(1);
    this.loadTechnicians();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadTechnicians();
  }

  loadTechnicians(): void {
    this.loading.set(true);
    const filter: FilterTechnicianPayload = {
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

    this.technicianService.getAllTechnicians(filter).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || 'Could not load technicians.');
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error('Could not load technicians.');
      },
    });
  }

  openAddTechnician(): void {
    const ref = this.dialog.open(TechnicianFormComponent, {
      width: '560px',
      maxWidth: '94vw',
      autoFocus: false,
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadTechnicians();
      }
    });
  }

  openEditTechnician(technician: TechnicianItem): void {
    const ref = this.dialog.open(TechnicianFormComponent, {
      data: { technician },
      width: '560px',
      maxWidth: '94vw',
      autoFocus: false,
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadTechnicians();
      }
    });
  }

  toggleTechnicianActive(technician: TechnicianItem): void {
    if (technician.isActive) {
      this.uiService
        .confirm({
          title: 'Deactivate technician',
          message: `Deactivate ${technician.name}? They will no longer appear in new case entry.`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .subscribe((confirmed) => {
          if (confirmed) {
            this.applySetActive(technician, false);
          }
        });
      return;
    }

    this.applySetActive(technician, true);
  }

  private applySetActive(technician: TechnicianItem, isActive: boolean): void {
    this.technicianService
      .setTechnicianActive(technician._id, isActive)
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success(
              res.message ||
                (isActive
                  ? 'Technician activated.'
                  : 'Technician deactivated.'),
            );
            this.loadTechnicians();
          } else {
            this.uiService.error(
              res.message || 'Could not update technician status.',
            );
          }
        },
        error: (err) => {
          this.uiService.error(
            err?.error?.message || 'Could not update technician status.',
          );
        },
      });
  }
}
