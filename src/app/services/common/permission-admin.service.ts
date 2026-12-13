import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ModulePermissions,
  PermissionAction,
  UserRole,
} from '../../interfaces/common/auth.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

export type PermissionModuleKey =
  | 'hospital'
  | 'doctor'
  | 'technician'
  | 'supplier'
  | 'category'
  | 'attribute'
  | 'product'
  | 'purchase'
  | 'stock'
  | 'case'
  | 'account'
  | 'transaction'
  | 'expense'
  | 'report'
  | 'dashboard'
  | 'setup'
  | 'user'
  | 'import'
  | 'audit';

export interface PermissionModuleDefinition {
  key: PermissionModuleKey;
  label: string;
}

export const PERMISSION_MODULES: PermissionModuleDefinition[] = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'case', label: 'Sales cases' },
  { key: 'purchase', label: 'Purchases' },
  { key: 'stock', label: 'Stock and lots' },
  { key: 'hospital', label: 'Hospitals' },
  { key: 'doctor', label: 'Doctors' },
  { key: 'technician', label: 'Technicians' },
  { key: 'supplier', label: 'Suppliers' },
  { key: 'category', label: 'Categories' },
  { key: 'attribute', label: 'Attributes' },
  { key: 'product', label: 'Products' },
  { key: 'account', label: 'Accounts (Cash & Bank)' },
  { key: 'transaction', label: 'Transactions' },
  { key: 'expense', label: 'Expenses' },
  { key: 'report', label: 'Reports' },
  { key: 'setup', label: 'Setup & settings' },
  { key: 'user', label: 'Users & permissions' },
  { key: 'import', label: 'Excel import' },
  { key: 'audit', label: 'Audit log' },
];

export const PERMISSION_ACTIONS: { key: PermissionAction; label: string }[] = [
  { key: 'view', label: 'View' },
  { key: 'create', label: 'Create' },
  { key: 'edit', label: 'Edit' },
  { key: 'cancel', label: 'Cancel' },
  { key: 'export', label: 'Export' },
];

export interface RolePermissionRecord {
  _id?: string;
  role: UserRole;
  modules?:
    | Array<ModulePermissions & { module: PermissionModuleKey }>
    | Partial<Record<PermissionModuleKey, ModulePermissions>>;
  permissions?: Partial<Record<PermissionModuleKey, ModulePermissions>>;
  canSeeCost?: boolean;
  canSeeProfit?: boolean;
  canSeeBank?: boolean;
  updatedAt?: string;
}

export interface UpdateRolePermissionPayload {
  modules: Partial<Record<PermissionModuleKey, ModulePermissions>>;
  canSeeCost: boolean;
  canSeeProfit: boolean;
  canSeeBank: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class PermissionAdminService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/permission`;

  getAll(): Observable<ResponsePayload<RolePermissionRecord[]>> {
    return this.http.post<ResponsePayload<RolePermissionRecord[]>>(
      `${this.apiBase}/get-all`,
      {},
    );
  }

  updateRole(
    role: UserRole,
    payload: UpdateRolePermissionPayload,
  ): Observable<ResponsePayload<RolePermissionRecord>> {
    return this.http.put<ResponsePayload<RolePermissionRecord>>(
      `${this.apiBase}/update-role/${role}`,
      payload,
    );
  }
}
