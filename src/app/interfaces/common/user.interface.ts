import { UserRole } from './auth.interface';

export interface UserItem {
  _id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: UserRole;
  isActive: boolean;
  mustChangePassword?: boolean;
  lastLoginAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUserPayload {
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  password: string;
  mustChangePassword?: boolean;
}

export interface UpdateUserPayload {
  name?: string;
  phone?: string;
  role?: UserRole;
  isActive?: boolean;
}

export interface FilterUserPayload {
  page?: number;
  pageSize?: number;
  search?: string;
  role?: UserRole;
  isActive?: boolean;
}

export interface ResetPasswordResponseData {
  temporaryPassword?: string;
  mustChangePassword?: boolean;
}

export interface LoginHistoryItem {
  _id: string;
  userId?: string;
  email?: string;
  userName?: string;
  role?: UserRole;
  success: boolean;
  ipAddress?: string | null;
  userAgent?: string | null;
  failureReason?: string | null;
  createdAt?: string;
  loggedInAt?: string;
}

export interface FilterLoginHistoryPayload {
  page?: number;
  pageSize?: number;
  userId?: string;
  success?: boolean;
  search?: string;
}
