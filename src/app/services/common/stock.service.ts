import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AddOpeningStockPayload,
  FilterLotsPayload,
  FilterStockBalancesPayload,
  FilterStockMovementsPayload,
  LotPickerPayload,
  LotPickerResponseData,
  StockBalanceItem,
  StockLotItem,
  StockMovementItem,
} from '../../interfaces/common/stock.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class StockService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/stock`;

  getAllLots(
    filter: FilterLotsPayload = {},
  ): Observable<ResponsePayload<StockLotItem[]>> {
    return this.http.post<ResponsePayload<StockLotItem[]>>(
      `${this.apiBase}/lot/get-all`,
      filter,
    );
  }

  getLotById(id: string): Observable<ResponsePayload<StockLotItem>> {
    return this.http.get<ResponsePayload<StockLotItem>>(
      `${this.apiBase}/lot/get-by-id/${id}`,
    );
  }

  getBalances(
    filter: FilterStockBalancesPayload = {},
  ): Observable<ResponsePayload<StockBalanceItem[]>> {
    return this.http.post<ResponsePayload<StockBalanceItem[]>>(
      `${this.apiBase}/balances`,
      filter,
    );
  }

  addOpeningStock(
    payload: AddOpeningStockPayload,
  ): Observable<ResponsePayload<unknown>> {
    return this.http.post<ResponsePayload<unknown>>(
      `${this.apiBase}/opening/add`,
      payload,
    );
  }

  getMovements(
    filter: FilterStockMovementsPayload = {},
  ): Observable<ResponsePayload<StockMovementItem[]>> {
    return this.http.post<ResponsePayload<StockMovementItem[]>>(
      `${this.apiBase}/movements/get-all`,
      filter,
    );
  }

  lotPicker(
    payload: LotPickerPayload,
  ): Observable<ResponsePayload<LotPickerResponseData>> {
    return this.http.post<ResponsePayload<LotPickerResponseData>>(
      `${this.apiBase}/lot-picker`,
      payload,
    );
  }
}
