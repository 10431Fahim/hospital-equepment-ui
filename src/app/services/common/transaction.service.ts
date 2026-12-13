import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AccountBalancesSummary } from '../../interfaces/common/account.interface';
import {
  AccountStatementQueryPayload,
  AccountStatementResult,
  CancelTransactionPayload,
  CashBookQueryPayload,
  CashBookResult,
  CreateTransactionPayload,
  FilterTransactionPayload,
  TransactionItem,
  TransferTransactionPayload,
} from '../../interfaces/common/transaction.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/transaction`;

  getAllTransactions(
    filter: FilterTransactionPayload = {},
  ): Observable<ResponsePayload<TransactionItem[]>> {
    return this.http.post<ResponsePayload<TransactionItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getTransactionById(id: string): Observable<ResponsePayload<TransactionItem>> {
    return this.http.get<ResponsePayload<TransactionItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createTransaction(
    payload: CreateTransactionPayload,
  ): Observable<ResponsePayload<TransactionItem>> {
    return this.http.post<ResponsePayload<TransactionItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  transfer(
    payload: TransferTransactionPayload,
  ): Observable<
    ResponsePayload<{
      transferGroupId: string;
      outTransaction: TransactionItem;
      inTransaction: TransactionItem;
    }>
  > {
    return this.http.post<
      ResponsePayload<{
        transferGroupId: string;
        outTransaction: TransactionItem;
        inTransaction: TransactionItem;
      }>
    >(`${this.apiBase}/transfer`, payload);
  }

  cancelTransaction(
    id: string,
    payload: CancelTransactionPayload,
  ): Observable<ResponsePayload<TransactionItem>> {
    return this.http.put<ResponsePayload<TransactionItem>>(
      `${this.apiBase}/cancel/${id}`,
      payload,
    );
  }

  getBalances(
    asOfDate?: string,
  ): Observable<ResponsePayload<AccountBalancesSummary>> {
    let params = new HttpParams();
    if (asOfDate) {
      params = params.set('asOfDate', asOfDate);
    }
    return this.http.get<ResponsePayload<AccountBalancesSummary>>(
      `${this.apiBase}/balances`,
      { params },
    );
  }

  getCashBook(
    query: CashBookQueryPayload = {},
  ): Observable<ResponsePayload<CashBookResult>> {
    return this.http.post<ResponsePayload<CashBookResult>>(
      `${this.apiBase}/cash-book`,
      query,
    );
  }

  getAccountStatement(
    query: AccountStatementQueryPayload,
  ): Observable<ResponsePayload<AccountStatementResult>> {
    return this.http.post<ResponsePayload<AccountStatementResult>>(
      `${this.apiBase}/account-statement`,
      query,
    );
  }
}
