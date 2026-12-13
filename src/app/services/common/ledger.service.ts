import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  PartyLedgerPayload,
  PartyLedgerResult,
  PartyStatementResult,
  PayableSummaryPayload,
  PayableSummaryResult,
  ReceivableAgingPayload,
  ReceivableAgingResult,
} from '../../interfaces/common/ledger.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class LedgerService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/ledger`;

  getPartyLedger(
    payload: PartyLedgerPayload,
  ): Observable<ResponsePayload<PartyLedgerResult>> {
    return this.http.post<ResponsePayload<PartyLedgerResult>>(
      `${this.apiBase}/party-ledger`,
      payload,
    );
  }

  getPartyStatement(
    payload: PartyLedgerPayload,
  ): Observable<ResponsePayload<PartyStatementResult>> {
    return this.http.post<ResponsePayload<PartyStatementResult>>(
      `${this.apiBase}/statement`,
      payload,
    );
  }

  getReceivableAging(
    payload: ReceivableAgingPayload = {},
  ): Observable<ResponsePayload<ReceivableAgingResult>> {
    return this.http.post<ResponsePayload<ReceivableAgingResult>>(
      `${this.apiBase}/receivable-aging`,
      payload,
    );
  }

  getPayableSummary(
    payload: PayableSummaryPayload = {},
  ): Observable<ResponsePayload<PayableSummaryResult>> {
    return this.http.post<ResponsePayload<PayableSummaryResult>>(
      `${this.apiBase}/payable-summary`,
      payload,
    );
  }
}
