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
  FilterSupplierPayload,
  SupplierItem,
} from '../../../interfaces/common/supplier.interface';
import { SupplierService } from '../../../services/common/supplier.service';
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
import { SupplierFormComponent } from '../supplier-form/supplier-form.component';

@Component({
  selector: 'app-supplier-list',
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
  templateUrl: './supplier-list.component.html',
  styleUrl: './supplier-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SupplierListComponent implements OnInit {
  private readonly supplierService = inject(SupplierService);
  private readonly uiService = inject(UiService);
  private readonly dialog = inject(MatDialog);

  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly CheckCircleIcon = CheckCircle2;
  readonly XCircleIcon = XCircle;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<SupplierItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<SupplierItem>['cellTemplate']>;

  readonly rows = signal<SupplierItem[]>([]);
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

  columns: DataTableColumn<SupplierItem>[] = [];

  ngOnInit(): void {
    this.columns = [
      {
        key: 'name',
        label: 'Supplier',
      },
      {
        key: 'contactPerson',
        label: 'Contact person',
        hideOnMobile: true,
        formatter: (row) => row.contactPerson || '—',
      },
      {
        key: 'phone',
        label: 'Phone',
        hideOnMobile: true,
        formatter: (row) => row.phone || '—',
      },
      {
        key: 'country',
        label: 'Country',
        hideOnMobile: true,
        formatter: (row) => row.country || '—',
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

    this.loadSuppliers();
  }

  onFilterChange(state: FilterRowState): void {
    this.search = state.search.trim();
    this.activeFilter = state.selectValues['active'] ?? '';
    this.currentPage.set(1);
    this.loadSuppliers();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadSuppliers();
  }

  loadSuppliers(): void {
    this.loading.set(true);
    const filter: FilterSupplierPayload = {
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

    this.supplierService.getAllSuppliers(filter).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || 'Could not load suppliers.');
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error('Could not load suppliers.');
      },
    });
  }

  openAddSupplier(): void {
    const ref = this.dialog.open(SupplierFormComponent, {
      width: '620px',
      maxWidth: '94vw',
      autoFocus: false,
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadSuppliers();
      }
    });
  }

  openEditSupplier(supplier: SupplierItem): void {
    const ref = this.dialog.open(SupplierFormComponent, {
      data: { supplier },
      width: '620px',
      maxWidth: '94vw',
      autoFocus: false,
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadSuppliers();
      }
    });
  }

  toggleSupplierActive(supplier: SupplierItem): void {
    if (supplier.isActive) {
      this.uiService
        .confirm({
          title: 'Deactivate supplier',
          message: `Deactivate ${supplier.name}? They will no longer appear in new purchase entry.`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .subscribe((confirmed) => {
          if (confirmed) {
            this.applySetActive(supplier, false);
          }
        });
      return;
    }

    this.applySetActive(supplier, true);
  }

  private applySetActive(supplier: SupplierItem, isActive: boolean): void {
    this.supplierService.setSupplierActive(supplier._id, isActive).subscribe({
      next: (res) => {
        if (res.success) {
          this.uiService.success(
            res.message ||
              (isActive ? 'Supplier activated.' : 'Supplier deactivated.'),
          );
          this.loadSuppliers();
        } else {
          this.uiService.error(
            res.message || 'Could not update supplier status.',
          );
        }
      },
      error: (err) => {
        this.uiService.error(
          err?.error?.message || 'Could not update supplier status.',
        );
      },
    });
  }
}
