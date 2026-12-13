import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CancelPurchaseReceiptPayload,
  CreatePurchaseReceiptPayload,
  FilterPurchaseReceiptPayload,
  PurchaseReceiptItem,
  UpdatePurchaseReceiptPayload,
} from '../../interfaces/common/purchase-receipt.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class PurchaseReceiptService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/purchase-receipt`;

  getAllPurchaseReceipts(
    filter: FilterPurchaseReceiptPayload = {},
  ): Observable<ResponsePayload<PurchaseReceiptItem[]>> {
    return this.http.post<ResponsePayload<PurchaseReceiptItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getPurchaseReceiptById(
    id: string,
  ): Observable<ResponsePayload<PurchaseReceiptItem>> {
    return this.http.get<ResponsePayload<PurchaseReceiptItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createPurchaseReceipt(
    payload: CreatePurchaseReceiptPayload,
  ): Observable<ResponsePayload<PurchaseReceiptItem>> {
    return this.http.post<ResponsePayload<PurchaseReceiptItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  updatePurchaseReceipt(
    id: string,
    payload: UpdatePurchaseReceiptPayload,
  ): Observable<ResponsePayload<PurchaseReceiptItem>> {
    return this.http.put<ResponsePayload<PurchaseReceiptItem>>(
      `${this.apiBase}/update/${id}`,
      payload,
    );
  }

  cancelPurchaseReceipt(
    id: string,
    payload: CancelPurchaseReceiptPayload,
  ): Observable<ResponsePayload<PurchaseReceiptItem>> {
    return this.http.put<ResponsePayload<PurchaseReceiptItem>>(
      `${this.apiBase}/cancel/${id}`,
      payload,
    );
  }
}
