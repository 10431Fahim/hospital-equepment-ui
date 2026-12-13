import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CancelPurchaseOrderPayload,
  FilterPurchaseOrderPayload,
  PurchaseOrderItem,
  SavePurchaseOrderPayload,
} from '../../interfaces/common/purchase-order.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class PurchaseOrderService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/purchase-order`;

  getAllPurchaseOrders(
    filter: FilterPurchaseOrderPayload = {},
  ): Observable<ResponsePayload<PurchaseOrderItem[]>> {
    return this.http.post<ResponsePayload<PurchaseOrderItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getPurchaseOrderById(id: string): Observable<ResponsePayload<PurchaseOrderItem>> {
    return this.http.get<ResponsePayload<PurchaseOrderItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createPurchaseOrder(
    payload: SavePurchaseOrderPayload,
  ): Observable<ResponsePayload<PurchaseOrderItem>> {
    return this.http.post<ResponsePayload<PurchaseOrderItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  updatePurchaseOrder(
    id: string,
    payload: Partial<SavePurchaseOrderPayload>,
  ): Observable<ResponsePayload<PurchaseOrderItem>> {
    return this.http.put<ResponsePayload<PurchaseOrderItem>>(
      `${this.apiBase}/update/${id}`,
      payload,
    );
  }

  cancelPurchaseOrder(
    id: string,
    payload: CancelPurchaseOrderPayload,
  ): Observable<ResponsePayload<PurchaseOrderItem>> {
    return this.http.put<ResponsePayload<PurchaseOrderItem>>(
      `${this.apiBase}/cancel/${id}`,
      payload,
    );
  }
}
