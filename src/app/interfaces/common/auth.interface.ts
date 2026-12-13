export type UserRole = 'owner' | 'manager' | 'staff';

export type PermissionAction = 'view' | 'create' | 'edit' | 'cancel' | 'export';

export type ModulePermissions = Partial<Record<PermissionAction, boolean>>;

export type PermissionMap = Record<string, ModulePermissions | string[]>;

export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: UserRole;
  isActive: boolean;
  mustChangePassword: boolean;
  lastLoginAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponseData {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
  sessionIdleMinutes?: number;
}

export interface MeResponseData {
  user: AuthUser;
  sessionIdleMinutes?: number;
}

export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
}

export interface MyPermissionsData {
  role?: UserRole;
  permissions?: PermissionMap;
  canSeeCost?: boolean;
  canSeeProfit?: boolean;
  canSeeBank?: boolean;
}
