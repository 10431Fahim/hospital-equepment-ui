import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AccountItem,
  FilterAccountPayload,
  SaveAccountPayload,
} from '../../interfaces/common/account.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/account`;

  getAllAccounts(
    filter: FilterAccountPayload = {},
  ): Observable<ResponsePayload<AccountItem[]>> {
    return this.http.post<ResponsePayload<AccountItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getAccountById(id: string): Observable<ResponsePayload<AccountItem>> {
    return this.http.get<ResponsePayload<AccountItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createAccount(
    payload: SaveAccountPayload,
  ): Observable<ResponsePayload<AccountItem>> {
    return this.http.post<ResponsePayload<AccountItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  updateAccount(
    id: string,
    payload: SaveAccountPayload,
  ): Observable<ResponsePayload<AccountItem>> {
    return this.http.put<ResponsePayload<AccountItem>>(
      `${this.apiBase}/update/${id}`,
      payload,
    );
  }

  setAccountActive(
    id: string,
    isActive: boolean,
    reason?: string,
  ): Observable<ResponsePayload<AccountItem>> {
    return this.http.put<ResponsePayload<AccountItem>>(
      `${this.apiBase}/set-active/${id}`,
      reason ? { isActive, reason } : { isActive },
    );
  }
}
