import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { STORAGE_KEYS } from '../../core/utils/storage-keys';
import {
  MyPermissionsData,
  PermissionAction,
  PermissionMap,
  UserRole,
} from '../../interfaces/common/auth.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';
import { StorageService } from './storage.service';

const OWNER_ONLY_MODULES = new Set([
  'users',
  'permissions',
  'backup',
  'company',
  'auditLog',
]);

const MANAGER_RESTRICTED_MODULES = new Set([
  'profitLoss',
  'accounts',
  'cashBook',
  'reconciliation',
  ...OWNER_ONLY_MODULES,
]);

const STAFF_ALLOWED_MODULES = new Set([
  'dashboard',
  'cases',
  'case',
  'quotations',
  'salesReturns',
  'purchaseOrders',
  'purchaseReceipts',
  'purchaseReturns',
  'stock',
  'stockTransfer',
  'stockCount',
  'writeOffs',
  'hospitals',
  'doctors',
  'technicians',
  'suppliers',
  'products',
  'categories',
  'attributes',
]);

@Injectable({
  providedIn: 'root',
})
export class PermissionService {
  private readonly http = inject(HttpClient);
  private readonly storageService = inject(StorageService);

  private readonly roleSignal = signal<UserRole | null>(null);
  private readonly permissionsSignal = signal<PermissionMap | null>(null);
  private readonly canSeeCostSignal = signal<boolean | null>(null);
  private readonly canSeeProfitSignal = signal<boolean | null>(null);
  private readonly canSeeBankSignal = signal<boolean | null>(null);

  setUserRole(role: UserRole | null): void {
    this.roleSignal.set(role);
  }

  restoreFromStorage(role?: UserRole | null): void {
    if (role !== undefined) {
      this.roleSignal.set(role);
    }
    const cached = this.storageService.getDataFromEncryptLocal<MyPermissionsData>(
      STORAGE_KEYS.permissions,
    );
    if (cached) {
      this.applyPermissionsData(cached);
    }
  }

  loadMyPermissions(): Observable<boolean> {
    return this.http
      .get<ResponsePayload<MyPermissionsData | PermissionMap>>(
        `${environment.apiBaseLink}/api/permission/my-permissions`,
      )
      .pipe(
        tap((res) => {
          if (res?.success && res.data) {
            const normalized = this.normalizeResponseData(res.data);
            this.applyPermissionsData(normalized);
            this.storageService.addDataToEncryptLocal(
              normalized,
              STORAGE_KEYS.permissions,
            );
          }
        }),
        map((res) => Boolean(res?.success)),
        catchError(() => of(false)),
      );
  }

  clearPermissions(): void {
    this.roleSignal.set(null);
    this.permissionsSignal.set(null);
    this.canSeeCostSignal.set(null);
    this.canSeeProfitSignal.set(null);
    this.canSeeBankSignal.set(null);
    this.storageService.removeDataFromEncryptLocal(STORAGE_KEYS.permissions);
  }

  isOwner(): boolean {
    return this.roleSignal() === 'owner';
  }

  can(module: string, action: PermissionAction | string = 'view'): boolean {
    const role = this.roleSignal();
    if (!role) {
      return false;
    }
    if (role === 'owner') {
      return true;
    }

    const perms = this.permissionsSignal();
    if (perms) {
      const entry = this.findModuleEntry(perms, module);
      if (entry !== undefined) {
        if (Array.isArray(entry)) {
          return entry.includes(action);
        }
        return Boolean(entry[action as PermissionAction]);
      }
    }

    return this.defaultRolePermission(role, module, action);
  }

  canSeeCost(): boolean {
    const role = this.roleSignal();
    if (!role) {
      return false;
    }
    if (role === 'owner') {
      return true;
    }
    const explicit = this.canSeeCostSignal();
    if (explicit !== null) {
      return explicit;
    }
    return role === 'manager';
  }

  canSeeProfit(): boolean {
    const role = this.roleSignal();
    if (!role) {
      return false;
    }
    if (role === 'owner') {
      return true;
    }
    const explicit = this.canSeeProfitSignal();
    if (explicit !== null) {
      return explicit;
    }
    return this.can('profitLoss', 'view');
  }

  canSeeBank(): boolean {
    const role = this.roleSignal();
    if (!role) {
      return false;
    }
    if (role === 'owner') {
      return true;
    }
    const explicit = this.canSeeBankSignal();
    if (explicit !== null) {
      return explicit;
    }
    return this.can('accounts', 'view');
  }

  private normalizeResponseData(
    raw: MyPermissionsData | PermissionMap | Record<string, unknown>,
  ): MyPermissionsData {
    if (
      'permissions' in raw &&
      raw['permissions'] &&
      typeof raw['permissions'] === 'object'
    ) {
      return raw as MyPermissionsData;
    }
    if (
      'modules' in raw &&
      raw['modules'] &&
      typeof raw['modules'] === 'object'
    ) {
      return {
        role: raw['role'] as UserRole | undefined,
        canSeeCost: raw['canSeeCost'] as boolean | undefined,
        canSeeProfit: raw['canSeeProfit'] as boolean | undefined,
        canSeeBank: raw['canSeeBank'] as boolean | undefined,
        permissions: raw['modules'] as PermissionMap,
      };
    }
    return {
      permissions: raw as PermissionMap,
    };
  }

  private applyPermissionsData(data: MyPermissionsData): void {
    if (data.role) {
      this.roleSignal.set(data.role);
    }
    if (data.permissions) {
      this.permissionsSignal.set(data.permissions);
    }
    if (typeof data.canSeeCost === 'boolean') {
      this.canSeeCostSignal.set(data.canSeeCost);
    }
    if (typeof data.canSeeProfit === 'boolean') {
      this.canSeeProfitSignal.set(data.canSeeProfit);
    }
    if (typeof data.canSeeBank === 'boolean') {
      this.canSeeBankSignal.set(data.canSeeBank);
    }
  }

  private findModuleEntry(perms: PermissionMap, module: string) {
    if (module in perms) {
      return perms[module];
    }
    const plural = `${module}s`;
    if (plural in perms) {
      return perms[plural];
    }
    const singular = module.endsWith('s') ? module.slice(0, -1) : module;
    if (singular in perms) {
      return perms[singular];
    }
    return undefined;
  }

  private defaultRolePermission(
    role: UserRole,
    module: string,
    _action: string,
  ): boolean {
    if (role === 'manager') {
      return !MANAGER_RESTRICTED_MODULES.has(module);
    }
    if (role === 'staff') {
      return STAFF_ALLOWED_MODULES.has(module);
    }
    return false;
  }
}
