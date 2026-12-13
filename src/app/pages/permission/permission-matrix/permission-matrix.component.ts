import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { ArrowLeft, LucideAngularModule, Save } from 'lucide-angular';
import {
  ModulePermissions,
  PermissionAction,
  UserRole,
} from '../../../interfaces/common/auth.interface';
import {
  PERMISSION_ACTIONS,
  PERMISSION_MODULES,
  PermissionAdminService,
  PermissionModuleKey,
  RolePermissionRecord,
} from '../../../services/common/permission-admin.service';
import { UiService } from '../../../services/core/ui.service';
import {
  ButtonComponent,
  PageHeaderComponent,
  TabItem,
  TabsComponent,
} from '../../../shared/ui';

interface RoleMatrixState {
  modules: Record<PermissionModuleKey, Required<ModulePermissions>>;
  canSeeCost: boolean;
  canSeeProfit: boolean;
  canSeeBank: boolean;
}

type EditableRole = 'manager' | 'staff';

function createEmptyRoleState(): RoleMatrixState {
  const modules = {} as Record<
    PermissionModuleKey,
    Required<ModulePermissions>
  >;
  for (const mod of PERMISSION_MODULES) {
    modules[mod.key] = {
      view: false,
      create: false,
      edit: false,
      cancel: false,
      export: false,
    };
  }
  return {
    modules,
    canSeeCost: false,
    canSeeProfit: false,
    canSeeBank: false,
  };
}

@Component({
  selector: 'app-permission-matrix',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    LucideAngularModule,
    PageHeaderComponent,
    TabsComponent,
    ButtonComponent,
  ],
  templateUrl: './permission-matrix.component.html',
  styleUrl: './permission-matrix.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PermissionMatrixComponent implements OnInit {
  private readonly permissionAdminService = inject(PermissionAdminService);
  private readonly uiService = inject(UiService);

  readonly ArrowLeftIcon = ArrowLeft;
  readonly SaveIcon = Save;

  readonly modules = PERMISSION_MODULES;
  readonly actions = PERMISSION_ACTIONS;

  readonly tabs: TabItem[] = [
    { id: 'manager', label: 'Manager' },
    { id: 'staff', label: 'Staff' },
  ];

  readonly activeRole = signal<EditableRole>('manager');
  readonly loading = signal(false);
  readonly saving = signal(false);

  private readonly stateByRole = signal<Record<EditableRole, RoleMatrixState>>({
    manager: createEmptyRoleState(),
    staff: createEmptyRoleState(),
  });

  readonly currentState = computed(
    () => this.stateByRole()[this.activeRole()],
  );

  ngOnInit(): void {
    this.loadPermissions();
  }

  onTabChange(tabId: string): void {
    if (tabId === 'manager' || tabId === 'staff') {
      this.activeRole.set(tabId);
    }
  }

  loadPermissions(): void {
    this.loading.set(true);
    this.permissionAdminService.getAll().subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && Array.isArray(res.data)) {
          const nextState: Record<EditableRole, RoleMatrixState> = {
            manager: createEmptyRoleState(),
            staff: createEmptyRoleState(),
          };
          for (const record of res.data) {
            if (record.role === 'manager' || record.role === 'staff') {
              nextState[record.role] = this.normalizeRecord(record);
            }
          }
          this.stateByRole.set(nextState);
        } else {
          this.uiService.error(res.message || 'Could not load permissions.');
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error('Could not load permissions.');
      },
    });
  }

  isChecked(moduleKey: PermissionModuleKey, action: PermissionAction): boolean {
    return Boolean(this.currentState().modules[moduleKey]?.[action]);
  }

  toggleAction(
    moduleKey: PermissionModuleKey,
    action: PermissionAction,
    checked: boolean,
  ): void {
    const role = this.activeRole();
    this.stateByRole.update((prev) => {
      const roleState = prev[role];
      const existingMod = roleState.modules[moduleKey];
      const updatedMod: Required<ModulePermissions> = {
        ...existingMod,
        [action]: checked,
      };
      if (action !== 'view' && checked) {
        updatedMod.view = true;
      }
      if (action === 'view' && !checked) {
        updatedMod.create = false;
        updatedMod.edit = false;
        updatedMod.cancel = false;
        updatedMod.export = false;
      }

      return {
        ...prev,
        [role]: {
          ...roleState,
          modules: {
            ...roleState.modules,
            [moduleKey]: updatedMod,
          },
        },
      };
    });
  }

  toggleCapability(
    key: 'canSeeCost' | 'canSeeProfit' | 'canSeeBank',
    checked: boolean,
  ): void {
    const role = this.activeRole();
    this.stateByRole.update((prev) => ({
      ...prev,
      [role]: {
        ...prev[role],
        [key]: checked,
      },
    }));
  }

  save(): void {
    const role: UserRole = this.activeRole();
    const state = this.currentState();
    this.saving.set(true);

    this.permissionAdminService
      .updateRole(role, {
        modules: state.modules,
        canSeeCost: state.canSeeCost,
        canSeeProfit: state.canSeeProfit,
        canSeeBank: state.canSeeBank,
      })
      .subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success) {
            const label = role === 'manager' ? 'Manager' : 'Staff';
            this.uiService.success(`${label} permissions saved.`);
          } else {
            this.uiService.error(res.message || 'Could not save permissions.');
          }
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(
            err?.error?.message || 'Could not save permissions.',
          );
        },
      });
  }

  private normalizeRecord(record: RolePermissionRecord): RoleMatrixState {
    const state = createEmptyRoleState();
    state.canSeeCost = Boolean(record.canSeeCost);
    state.canSeeProfit = Boolean(record.canSeeProfit);
    state.canSeeBank = Boolean(record.canSeeBank);

    const source = record.modules ?? record.permissions;
    if (Array.isArray(source)) {
      for (const item of source) {
        if (item.module && item.module in state.modules) {
          state.modules[item.module] = {
            view: Boolean(item.view),
            create: Boolean(item.create),
            edit: Boolean(item.edit),
            cancel: Boolean(item.cancel),
            export: Boolean(item.export),
          };
        }
      }
    } else if (source && typeof source === 'object') {
      for (const mod of PERMISSION_MODULES) {
        const flags = source[mod.key];
        if (flags) {
          state.modules[mod.key] = {
            view: Boolean(flags.view),
            create: Boolean(flags.create),
            edit: Boolean(flags.edit),
            cancel: Boolean(flags.cancel),
            export: Boolean(flags.export),
          };
        }
      }
    }

    return state;
  }
}
