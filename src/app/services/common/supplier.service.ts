import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  FilterSupplierPayload,
  SaveSupplierPayload,
  SupplierItem,
} from '../../interfaces/common/supplier.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class SupplierService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/supplier`;

  getAllSuppliers(
    filter: FilterSupplierPayload = {},
  ): Observable<ResponsePayload<SupplierItem[]>> {
    return this.http.post<ResponsePayload<SupplierItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getSupplierById(id: string): Observable<ResponsePayload<SupplierItem>> {
    return this.http.get<ResponsePayload<SupplierItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createSupplier(
    payload: SaveSupplierPayload,
  ): Observable<ResponsePayload<SupplierItem>> {
    return this.http.post<ResponsePayload<SupplierItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  updateSupplier(
    id: string,
    payload: SaveSupplierPayload,
  ): Observable<ResponsePayload<SupplierItem>> {
    return this.http.put<ResponsePayload<SupplierItem>>(
      `${this.apiBase}/update/${id}`,
      payload,
    );
  }

  setSupplierActive(
    id: string,
    isActive: boolean,
  ): Observable<ResponsePayload<SupplierItem>> {
    return this.http.put<ResponsePayload<SupplierItem>>(
      `${this.apiBase}/set-active/${id}`,
      { isActive },
    );
  }
}
