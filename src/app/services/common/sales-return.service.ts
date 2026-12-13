import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CreateSalesReturnPayload,
  FilterSalesReturnPayload,
  SalesReturnItem,
} from '../../interfaces/common/sales-return.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class SalesReturnService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/sales-return`;

  addSalesReturn(
    payload: CreateSalesReturnPayload,
  ): Observable<ResponsePayload<SalesReturnItem>> {
    return this.http.post<ResponsePayload<SalesReturnItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  getAllSalesReturns(
    filter: FilterSalesReturnPayload = {},
  ): Observable<ResponsePayload<SalesReturnItem[]>> {
    return this.http.post<ResponsePayload<SalesReturnItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getSalesReturnById(id: string): Observable<ResponsePayload<SalesReturnItem>> {
    return this.http.get<ResponsePayload<SalesReturnItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  cancelSalesReturn(
    id: string,
    reason: string,
  ): Observable<ResponsePayload<SalesReturnItem>> {
    return this.http.put<ResponsePayload<SalesReturnItem>>(
      `${this.apiBase}/cancel/${id}`,
      { reason },
    );
  }
}
