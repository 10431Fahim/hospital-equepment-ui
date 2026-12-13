import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CreateUserPayload,
  FilterLoginHistoryPayload,
  FilterUserPayload,
  LoginHistoryItem,
  ResetPasswordResponseData,
  UpdateUserPayload,
  UserItem,
} from '../../interfaces/common/user.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/user`;

  getAllUsers(
    filter: FilterUserPayload = {},
  ): Observable<ResponsePayload<UserItem[]>> {
    return this.http.post<ResponsePayload<UserItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  createUser(
    payload: CreateUserPayload,
  ): Observable<ResponsePayload<UserItem>> {
    return this.http.post<ResponsePayload<UserItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  updateUser(
    id: string,
    payload: UpdateUserPayload,
  ): Observable<ResponsePayload<UserItem>> {
    return this.http.put<ResponsePayload<UserItem>>(
      `${this.apiBase}/update/${id}`,
      payload,
    );
  }

  setUserActive(
    id: string,
    isActive: boolean,
  ): Observable<ResponsePayload<UserItem>> {
    return this.http.put<ResponsePayload<UserItem>>(
      `${this.apiBase}/set-active/${id}`,
      { isActive },
    );
  }

  resetPassword(
    id: string,
    temporaryPassword?: string,
  ): Observable<ResponsePayload<ResetPasswordResponseData>> {
    const body = temporaryPassword ? { temporaryPassword } : {};
    return this.http.put<ResponsePayload<ResetPasswordResponseData>>(
      `${this.apiBase}/reset-password/${id}`,
      body,
    );
  }

  getLoginHistory(
    filter: FilterLoginHistoryPayload = {},
  ): Observable<ResponsePayload<LoginHistoryItem[]>> {
    return this.http.post<ResponsePayload<LoginHistoryItem[]>>(
      `${this.apiBase}/login-history/get-all`,
      filter,
    );
  }
}
