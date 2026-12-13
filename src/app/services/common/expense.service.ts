import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CancelExpensePayload,
  ConfirmRecurringExpensePayload,
  CreateExpenseCategoryPayload,
  CreateExpensePayload,
  CreateRecurringExpensePayload,
  ExpenseCategoryItem,
  ExpenseItem,
  FilterExpenseCategoryPayload,
  FilterExpensePayload,
  FilterRecurringExpensePayload,
  RecurringExpenseItem,
  RecurringReminderItem,
  UpdateExpenseCategoryPayload,
  UpdateRecurringExpensePayload,
} from '../../interfaces/common/expense.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/expense`;

  // ---------------------------------------------------------------------------
  // Categories
  // ---------------------------------------------------------------------------

  getAllCategories(
    filter: FilterExpenseCategoryPayload = {},
  ): Observable<ResponsePayload<ExpenseCategoryItem[]>> {
    return this.http.post<ResponsePayload<ExpenseCategoryItem[]>>(
      `${this.apiBase}/category/get-all`,
      filter,
    );
  }

  createCategory(
    payload: CreateExpenseCategoryPayload,
  ): Observable<ResponsePayload<ExpenseCategoryItem>> {
    return this.http.post<ResponsePayload<ExpenseCategoryItem>>(
      `${this.apiBase}/category/add`,
      payload,
    );
  }

  updateCategory(
    id: string,
    payload: UpdateExpenseCategoryPayload,
  ): Observable<ResponsePayload<ExpenseCategoryItem>> {
    return this.http.put<ResponsePayload<ExpenseCategoryItem>>(
      `${this.apiBase}/category/update/${id}`,
      payload,
    );
  }

  setCategoryActive(
    id: string,
    isActive: boolean,
  ): Observable<ResponsePayload<ExpenseCategoryItem>> {
    return this.http.put<ResponsePayload<ExpenseCategoryItem>>(
      `${this.apiBase}/category/set-active/${id}`,
      { isActive },
    );
  }

  // ---------------------------------------------------------------------------
  // Expenses
  // ---------------------------------------------------------------------------

  getAllExpenses(
    filter: FilterExpensePayload = {},
  ): Observable<ResponsePayload<ExpenseItem[]>> {
    return this.http.post<ResponsePayload<ExpenseItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getExpenseById(id: string): Observable<ResponsePayload<ExpenseItem>> {
    return this.http.get<ResponsePayload<ExpenseItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createExpense(
    payload: CreateExpensePayload,
  ): Observable<ResponsePayload<ExpenseItem>> {
    return this.http.post<ResponsePayload<ExpenseItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  cancelExpense(
    id: string,
    payload: CancelExpensePayload,
  ): Observable<ResponsePayload<ExpenseItem>> {
    return this.http.put<ResponsePayload<ExpenseItem>>(
      `${this.apiBase}/cancel/${id}`,
      payload,
    );
  }

  // ---------------------------------------------------------------------------
  // Recurring Expenses & Reminders
  // ---------------------------------------------------------------------------

  getAllRecurring(
    filter: FilterRecurringExpensePayload = {},
  ): Observable<ResponsePayload<RecurringExpenseItem[]>> {
    return this.http.post<ResponsePayload<RecurringExpenseItem[]>>(
      `${this.apiBase}/recurring/get-all`,
      filter,
    );
  }

  createRecurring(
    payload: CreateRecurringExpensePayload,
  ): Observable<ResponsePayload<RecurringExpenseItem>> {
    return this.http.post<ResponsePayload<RecurringExpenseItem>>(
      `${this.apiBase}/recurring/add`,
      payload,
    );
  }

  updateRecurring(
    id: string,
    payload: UpdateRecurringExpensePayload,
  ): Observable<ResponsePayload<RecurringExpenseItem>> {
    return this.http.put<ResponsePayload<RecurringExpenseItem>>(
      `${this.apiBase}/recurring/update/${id}`,
      payload,
    );
  }

  setRecurringActive(
    id: string,
    isActive: boolean,
  ): Observable<ResponsePayload<RecurringExpenseItem>> {
    return this.http.put<ResponsePayload<RecurringExpenseItem>>(
      `${this.apiBase}/recurring/set-active/${id}`,
      { isActive },
    );
  }

  getRecurringReminders(
    month?: string,
  ): Observable<ResponsePayload<RecurringReminderItem[]>> {
    const query = month ? `?month=${encodeURIComponent(month)}` : '';
    return this.http.get<ResponsePayload<RecurringReminderItem[]>>(
      `${this.apiBase}/recurring-reminders${query}`,
    );
  }

  confirmRecurring(
    id: string,
    payload: ConfirmRecurringExpensePayload = {},
  ): Observable<ResponsePayload<ExpenseItem>> {
    return this.http.post<ResponsePayload<ExpenseItem>>(
      `${this.apiBase}/recurring-confirm/${id}`,
      payload,
    );
  }
}
