import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CaseDraftFromQuotation,
  CreateQuotationPayload,
  FilterQuotationPayload,
  QuotationItem,
  QuotationPrintData,
  UpdateQuotationPayload,
} from '../../interfaces/common/billing-document.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class QuotationService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/quotation`;

  addQuotation(
    payload: CreateQuotationPayload,
  ): Observable<ResponsePayload<QuotationItem>> {
    return this.http.post<ResponsePayload<QuotationItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  updateQuotation(
    id: string,
    payload: UpdateQuotationPayload,
  ): Observable<ResponsePayload<QuotationItem>> {
    return this.http.put<ResponsePayload<QuotationItem>>(
      `${this.apiBase}/update/${id}`,
      payload,
    );
  }

  getAllQuotations(
    filter: FilterQuotationPayload = {},
  ): Observable<ResponsePayload<QuotationItem[]>> {
    return this.http.post<ResponsePayload<QuotationItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getQuotationById(id: string): Observable<ResponsePayload<QuotationItem>> {
    return this.http.get<ResponsePayload<QuotationItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  cancelQuotation(
    id: string,
    reason: string,
  ): Observable<ResponsePayload<QuotationItem>> {
    return this.http.put<ResponsePayload<QuotationItem>>(
      `${this.apiBase}/cancel/${id}`,
      { reason },
    );
  }

  convertToCaseDraft(
    id: string,
  ): Observable<ResponsePayload<CaseDraftFromQuotation>> {
    return this.http.post<ResponsePayload<CaseDraftFromQuotation>>(
      `${this.apiBase}/convert-to-case-draft/${id}`,
      {},
    );
  }

  getPrintData(id: string): Observable<ResponsePayload<QuotationPrintData>> {
    return this.http.get<ResponsePayload<QuotationPrintData>>(
      `${this.apiBase}/get-print-data/${id}`,
    );
  }
}
