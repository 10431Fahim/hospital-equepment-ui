import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  TemplateRef,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RouterModule } from '@angular/router';
import {
  History,
  KeyRound,
  LucideAngularModule,
  Pencil,
  Plus,
  ShieldCheck,
  UserCheck,
  UserX,
} from 'lucide-angular';
import {
  FilterUserPayload,
  UserItem,
} from '../../../interfaces/common/user.interface';
import { UserService } from '../../../services/common/user.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import {
  BadgeComponent,
  BadgeTone,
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
import { UserFormComponent } from '../user-form/user-form.component';
import { UserLoginHistoryDialogComponent } from '../user-login-history-dialog/user-login-history-dialog.component';
import { UserResetPasswordDialogComponent } from '../user-reset-password-dialog/user-reset-password-dialog.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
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
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserListComponent implements OnInit {
  private readonly userService = inject(UserService);
  private readonly uiService = inject(UiService);
  private readonly dialog = inject(MatDialog);

  readonly PlusIcon = Plus;
  readonly ShieldCheckIcon = ShieldCheck;
  readonly PencilIcon = Pencil;
  readonly KeyRoundIcon = KeyRound;
  readonly HistoryIcon = History;
  readonly UserCheckIcon = UserCheck;
  readonly UserXIcon = UserX;

  @ViewChild('roleTpl', { static: true })
  roleTpl!: NonNullable<DataTableColumn<UserItem>['cellTemplate']>;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<UserItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<UserItem>['cellTemplate']>;

  readonly rows = signal<UserItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);

  private search = '';
  private activeFilter = '';
  private roleFilter = '';

  readonly filterSelects: FilterSelectConfig[] = [
    {
      key: 'role',
      label: 'Role',
      placeholder: 'All roles',
      options: [
        { label: 'All roles', value: '' },
        { label: 'Owner', value: 'owner' },
        { label: 'Manager', value: 'manager' },
        { label: 'Staff', value: 'staff' },
      ],
    },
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

  columns: DataTableColumn<UserItem>[] = [];

  ngOnInit(): void {
    this.columns = [
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      {
        key: 'phone',
        label: 'Phone',
        formatter: (row) => row.phone || '—',
      },
      {
        key: 'role',
        label: 'Role',
        cellTemplate: this.roleTpl,
      },
      {
        key: 'isActive',
        label: 'Status',
        cellTemplate: this.statusTpl,
      },
      {
        key: 'lastLoginAt',
        label: 'Last login',
        type: 'date',
        hideOnMobile: true,
      },
      {
        key: 'actions',
        label: 'Actions',
        align: 'right',
        cellTemplate: this.actionsTpl,
      },
    ];

    this.loadUsers();
  }

  onFilterChange(state: FilterRowState): void {
    this.search = state.search.trim();
    this.roleFilter = state.selectValues['role'] ?? '';
    this.activeFilter = state.selectValues['active'] ?? '';
    this.currentPage.set(1);
    this.loadUsers();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading.set(true);
    const filter: FilterUserPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };

    if (this.search) {
      filter.search = this.search;
    }
    if (this.roleFilter === 'owner' || this.roleFilter === 'manager' || this.roleFilter === 'staff') {
      filter.role = this.roleFilter;
    }
    if (this.activeFilter === 'true') {
      filter.isActive = true;
    } else if (this.activeFilter === 'false') {
      filter.isActive = false;
    }

    this.userService.getAllUsers(filter).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || 'Could not load users.');
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error('Could not load users.');
      },
    });
  }

  openAddUser(): void {
    const ref = this.dialog.open(UserFormComponent, {
      width: '560px',
      maxWidth: '94vw',
      autoFocus: false,
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadUsers();
      }
    });
  }

  openEditUser(user: UserItem): void {
    const ref = this.dialog.open(UserFormComponent, {
      data: { user },
      width: '560px',
      maxWidth: '94vw',
      autoFocus: false,
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadUsers();
      }
    });
  }

  toggleUserActive(user: UserItem): void {
    if (user.isActive) {
      this.uiService
        .confirm({
          title: 'Deactivate user',
          message: `Deactivate ${user.name}? They will no longer be able to sign in.`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .subscribe((confirmed) => {
          if (confirmed) {
            this.applySetActive(user, false);
          }
        });
      return;
    }

    this.applySetActive(user, true);
  }

  private applySetActive(user: UserItem, isActive: boolean): void {
    this.userService.setUserActive(user._id, isActive).subscribe({
      next: (res) => {
        if (res.success) {
          this.uiService.success(
            isActive ? `${user.name} activated.` : `${user.name} deactivated.`,
          );
          this.loadUsers();
        } else {
          this.uiService.error(res.message || 'Could not update user status.');
        }
      },
      error: (err) => {
        this.uiService.error(
          err?.error?.message || 'Could not update user status.',
        );
      },
    });
  }

  openResetPassword(user: UserItem): void {
    this.dialog.open(UserResetPasswordDialogComponent, {
      data: { user },
      width: '460px',
      maxWidth: '94vw',
      autoFocus: false,
    });
  }

  openLoginHistory(user: UserItem): void {
    this.dialog.open(UserLoginHistoryDialogComponent, {
      data: { user },
      width: '760px',
      maxWidth: '96vw',
      autoFocus: false,
    });
  }

  roleTone(role: string): BadgeTone {
    if (role === 'owner') {
      return 'accent';
    }
    if (role === 'manager') {
      return 'positive';
    }
    return 'neutral';
  }

  roleLabel(role: string): string {
    if (role === 'owner') {
      return 'Owner';
    }
    if (role === 'manager') {
      return 'Manager';
    }
    return 'Staff';
  }
}
