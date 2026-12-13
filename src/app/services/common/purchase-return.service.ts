import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AvailableLotItem,
  CancelPurchaseReturnPayload,
  CreatePurchaseReturnPayload,
  FilterLotsPayload,
  FilterPurchaseReturnPayload,
  PurchaseReturnItem,
} from '../../interfaces/common/purchase-return.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class PurchaseReturnService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/purchase-return`;
  private readonly stockApiBase = `${environment.apiBaseLink}/api/stock`;

  getAllPurchaseReturns(
    filter: FilterPurchaseReturnPayload = {},
  ): Observable<ResponsePayload<PurchaseReturnItem[]>> {
    return this.http.post<ResponsePayload<PurchaseReturnItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getPurchaseReturnById(
    id: string,
  ): Observable<ResponsePayload<PurchaseReturnItem>> {
    return this.http.get<ResponsePayload<PurchaseReturnItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createPurchaseReturn(
    payload: CreatePurchaseReturnPayload,
  ): Observable<ResponsePayload<PurchaseReturnItem>> {
    return this.http.post<ResponsePayload<PurchaseReturnItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  cancelPurchaseReturn(
    id: string,
    payload: CancelPurchaseReturnPayload,
  ): Observable<ResponsePayload<PurchaseReturnItem>> {
    return this.http.put<ResponsePayload<PurchaseReturnItem>>(
      `${this.apiBase}/cancel/${id}`,
      payload,
    );
  }

  getAvailableLots(
    filter: FilterLotsPayload = {},
  ): Observable<ResponsePayload<AvailableLotItem[]>> {
    return this.http.post<ResponsePayload<AvailableLotItem[]>>(
      `${this.stockApiBase}/lot/get-all`,
      filter,
    );
  }
}
