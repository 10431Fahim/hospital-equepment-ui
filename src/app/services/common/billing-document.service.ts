import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  BillingDocumentItem,
  BillingDocumentType,
  BillingPrintData,
  FilterBillingDocumentPayload,
} from '../../interfaces/common/billing-document.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class BillingDocumentService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/billing-document`;

  generate(
    caseId: string,
    type: BillingDocumentType,
  ): Observable<ResponsePayload<BillingDocumentItem>> {
    return this.http.post<ResponsePayload<BillingDocumentItem>>(
      `${this.apiBase}/generate/${caseId}/${type}`,
      {},
    );
  }

  getPrintData(
    id: string,
    showPrices = false,
  ): Observable<ResponsePayload<BillingPrintData>> {
    const params = new HttpParams().set('showPrices', String(showPrices));
    return this.http.get<ResponsePayload<BillingPrintData>>(
      `${this.apiBase}/get-print-data/${id}`,
      { params },
    );
  }

  getAll(
    filter: FilterBillingDocumentPayload = {},
  ): Observable<ResponsePayload<BillingDocumentItem[]>> {
    return this.http.post<ResponsePayload<BillingDocumentItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getById(id: string): Observable<ResponsePayload<BillingDocumentItem>> {
    return this.http.get<ResponsePayload<BillingDocumentItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }
}
