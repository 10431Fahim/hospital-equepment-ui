import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CreateSalesCasePayload,
  FilterSalesCasePayload,
  SalesCaseItem,
  UpdateSalesCasePayload,
} from '../../interfaces/common/sales-case.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class SalesCaseService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/sales-case`;

  addSalesCase(
    payload: CreateSalesCasePayload,
  ): Observable<ResponsePayload<SalesCaseItem>> {
    return this.http.post<ResponsePayload<SalesCaseItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  getAllSalesCases(
    filter: FilterSalesCasePayload = {},
  ): Observable<ResponsePayload<SalesCaseItem[]>> {
    return this.http.post<ResponsePayload<SalesCaseItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getSalesCaseById(id: string): Observable<ResponsePayload<SalesCaseItem>> {
    return this.http.get<ResponsePayload<SalesCaseItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  updateSalesCase(
    id: string,
    payload: UpdateSalesCasePayload,
  ): Observable<ResponsePayload<SalesCaseItem>> {
    return this.http.put<ResponsePayload<SalesCaseItem>>(
      `${this.apiBase}/update/${id}`,
      payload,
    );
  }

  cancelSalesCase(
    id: string,
    reason: string,
  ): Observable<ResponsePayload<SalesCaseItem>> {
    return this.http.put<ResponsePayload<SalesCaseItem>>(
      `${this.apiBase}/cancel/${id}`,
      { reason },
    );
  }
}
