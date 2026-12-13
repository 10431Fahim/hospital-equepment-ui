import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CancelStockTransferPayload,
  CreateStockTransferPayload,
  FilterStockTransferPayload,
  StockTransferItem,
} from '../../interfaces/common/stock-transfer.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class StockTransferService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/stock-transfer`;

  getAllTransfers(
    filter: FilterStockTransferPayload = {},
  ): Observable<ResponsePayload<StockTransferItem[]>> {
    return this.http.post<ResponsePayload<StockTransferItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getTransferById(id: string): Observable<ResponsePayload<StockTransferItem>> {
    return this.http.get<ResponsePayload<StockTransferItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createTransfer(
    payload: CreateStockTransferPayload,
  ): Observable<ResponsePayload<StockTransferItem>> {
    return this.http.post<ResponsePayload<StockTransferItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  cancelTransfer(
    id: string,
    payload: CancelStockTransferPayload,
  ): Observable<ResponsePayload<StockTransferItem>> {
    return this.http.put<ResponsePayload<StockTransferItem>>(
      `${this.apiBase}/cancel/${id}`,
      payload,
    );
  }
}
