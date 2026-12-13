import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CancelStockCountPayload,
  FilterStockCountPayload,
  StartStockCountPayload,
  StockCountItem,
  UpdateStockCountLinePayload,
} from '../../interfaces/common/stock-count.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class StockCountService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/stock-count`;

  start(
    payload: StartStockCountPayload,
  ): Observable<ResponsePayload<StockCountItem>> {
    return this.http.post<ResponsePayload<StockCountItem>>(
      `${this.apiBase}/start`,
      payload,
    );
  }

  updateLine(
    id: string,
    payload: UpdateStockCountLinePayload,
  ): Observable<ResponsePayload<StockCountItem>> {
    return this.http.put<ResponsePayload<StockCountItem>>(
      `${this.apiBase}/update-line/${id}`,
      payload,
    );
  }

  getAll(
    filter: FilterStockCountPayload = {},
  ): Observable<ResponsePayload<StockCountItem[]>> {
    return this.http.post<ResponsePayload<StockCountItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getById(id: string): Observable<ResponsePayload<StockCountItem>> {
    return this.http.get<ResponsePayload<StockCountItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  submit(id: string): Observable<ResponsePayload<StockCountItem>> {
    return this.http.put<ResponsePayload<StockCountItem>>(
      `${this.apiBase}/submit/${id}`,
      {},
    );
  }

  approve(id: string): Observable<ResponsePayload<StockCountItem>> {
    return this.http.put<ResponsePayload<StockCountItem>>(
      `${this.apiBase}/approve/${id}`,
      {},
    );
  }

  cancel(
    id: string,
    payload: CancelStockCountPayload,
  ): Observable<ResponsePayload<StockCountItem>> {
    return this.http.put<ResponsePayload<StockCountItem>>(
      `${this.apiBase}/cancel/${id}`,
      payload,
    );
  }
}
