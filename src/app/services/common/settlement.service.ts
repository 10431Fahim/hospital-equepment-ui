import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CancelSettlementPayload,
  CreateSettlementPayload,
  FilterSettlementPayload,
  OpenDocumentItem,
  SettlementItem,
  SettlementPartyType,
} from '../../interfaces/common/settlement.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class SettlementService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/settlement`;

  getOpenDocuments(
    partyType: SettlementPartyType,
    partyId: string,
  ): Observable<ResponsePayload<OpenDocumentItem[]>> {
    return this.http.get<ResponsePayload<OpenDocumentItem[]>>(
      `${this.apiBase}/open-documents/${partyType}/${partyId}`,
    );
  }

  getAllSettlements(
    filter: FilterSettlementPayload = {},
  ): Observable<ResponsePayload<SettlementItem[]>> {
    return this.http.post<ResponsePayload<SettlementItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getSettlementById(id: string): Observable<ResponsePayload<SettlementItem>> {
    return this.http.get<ResponsePayload<SettlementItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createSettlement(
    payload: CreateSettlementPayload,
  ): Observable<ResponsePayload<SettlementItem>> {
    return this.http.post<ResponsePayload<SettlementItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  cancelSettlement(
    id: string,
    payload: CancelSettlementPayload,
  ): Observable<ResponsePayload<SettlementItem>> {
    return this.http.put<ResponsePayload<SettlementItem>>(
      `${this.apiBase}/cancel/${id}`,
      payload,
    );
  }
}
