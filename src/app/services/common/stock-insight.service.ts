import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  StockAlertsData,
  StockLotItem,
} from '../../interfaces/common/stock.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class StockInsightService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/stock-insight`;

  getAlerts(): Observable<ResponsePayload<StockAlertsData>> {
    return this.http.get<ResponsePayload<StockAlertsData>>(
      `${this.apiBase}/alerts`,
    );
  }

  getLotByBarcode(code: string): Observable<ResponsePayload<StockLotItem>> {
    return this.http.get<ResponsePayload<StockLotItem>>(
      `${this.apiBase}/lot-by-barcode/${encodeURIComponent(code)}`,
    );
  }

  traceByLot(lotId: string): Observable<ResponsePayload<unknown>> {
    return this.http.get<ResponsePayload<unknown>>(
      `${this.apiBase}/trace-by-lot/${lotId}`,
    );
  }
}
