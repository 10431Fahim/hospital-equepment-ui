import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CategoryItem,
  FilterCategoryPayload,
  SaveCategoryPayload,
} from '../../interfaces/common/category.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/category`;

  getAllCategories(
    filter: FilterCategoryPayload = {},
  ): Observable<ResponsePayload<CategoryItem[]>> {
    return this.http.post<ResponsePayload<CategoryItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getCategoryById(id: string): Observable<ResponsePayload<CategoryItem>> {
    return this.http.get<ResponsePayload<CategoryItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createCategory(
    payload: SaveCategoryPayload,
  ): Observable<ResponsePayload<CategoryItem>> {
    return this.http.post<ResponsePayload<CategoryItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  updateCategory(
    id: string,
    payload: Partial<SaveCategoryPayload>,
  ): Observable<ResponsePayload<CategoryItem>> {
    return this.http.put<ResponsePayload<CategoryItem>>(
      `${this.apiBase}/update/${id}`,
      payload,
    );
  }

  setCategoryActive(
    id: string,
    isActive: boolean,
    reason?: string,
  ): Observable<ResponsePayload<CategoryItem>> {
    return this.http.put<ResponsePayload<CategoryItem>>(
      `${this.apiBase}/set-active/${id}`,
      reason ? { isActive, reason } : { isActive },
    );
  }
}
