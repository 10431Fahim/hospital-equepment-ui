import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  FilterReconciliationPayload,
  ReconciliationItem,
  ReconciliationSummary,
  StartReconciliationPayload,
  ToggleReconciliationResult,
} from '../../interfaces/common/reconciliation.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class ReconciliationService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/reconciliation`;

  start(
    payload: StartReconciliationPayload,
  ): Observable<ResponsePayload<ReconciliationItem>> {
    return this.http.post<ResponsePayload<ReconciliationItem>>(
      `${this.apiBase}/start`,
      payload,
    );
  }

  toggle(
    id: string,
    transactionId: string,
  ): Observable<ResponsePayload<ToggleReconciliationResult>> {
    return this.http.put<ResponsePayload<ToggleReconciliationResult>>(
      `${this.apiBase}/toggle/${id}/${transactionId}`,
      {},
    );
  }

  getById(id: string): Observable<ResponsePayload<ReconciliationSummary>> {
    return this.http.get<ResponsePayload<ReconciliationSummary>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  complete(id: string): Observable<ResponsePayload<ReconciliationItem>> {
    return this.http.put<ResponsePayload<ReconciliationItem>>(
      `${this.apiBase}/complete/${id}`,
      {},
    );
  }

  getAll(
    filter: FilterReconciliationPayload = {},
  ): Observable<ResponsePayload<ReconciliationItem[]>> {
    return this.http.post<ResponsePayload<ReconciliationItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }
}
