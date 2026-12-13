import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  BudgetVsActualReport,
  ExpenseBudgetItem,
  SetExpenseBudgetPayload,
} from '../../interfaces/common/expense.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class ExpenseBudgetService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/expense`;

  setBudget(
    payload: SetExpenseBudgetPayload,
  ): Observable<ResponsePayload<ExpenseBudgetItem>> {
    return this.http.post<ResponsePayload<ExpenseBudgetItem>>(
      `${this.apiBase}/budget/set`,
      payload,
    );
  }

  getBudgets(month?: string): Observable<ResponsePayload<ExpenseBudgetItem[]>> {
    const query = month ? `?month=${encodeURIComponent(month)}` : '';
    return this.http.get<ResponsePayload<ExpenseBudgetItem[]>>(
      `${this.apiBase}/budget/get${query}`,
    );
  }

  getBudgetVsActual(
    month?: string,
  ): Observable<ResponsePayload<BudgetVsActualReport>> {
    return this.http.post<ResponsePayload<BudgetVsActualReport>>(
      `${this.apiBase}/budget-vs-actual`,
      month ? { month } : {},
    );
  }
}
