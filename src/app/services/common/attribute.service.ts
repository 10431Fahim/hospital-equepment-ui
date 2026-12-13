import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AttributeTypeItem,
  AttributeValueItem,
  FilterAttributeTypePayload,
  FilterAttributeValuePayload,
  QuickAddAttributeValuePayload,
  SaveAttributeTypePayload,
  SaveAttributeValuePayload,
  UpdateAttributeValuePayload,
} from '../../interfaces/common/attribute.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class AttributeService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/attribute`;

  getAllTypes(
    filter: FilterAttributeTypePayload = {},
  ): Observable<ResponsePayload<AttributeTypeItem[]>> {
    return this.http.post<ResponsePayload<AttributeTypeItem[]>>(
      `${this.apiBase}/type/get-all`,
      filter,
    );
  }

  getTypeById(id: string): Observable<ResponsePayload<AttributeTypeItem>> {
    return this.http.get<ResponsePayload<AttributeTypeItem>>(
      `${this.apiBase}/type/get-by-id/${id}`,
    );
  }

  createType(
    payload: SaveAttributeTypePayload,
  ): Observable<ResponsePayload<AttributeTypeItem>> {
    return this.http.post<ResponsePayload<AttributeTypeItem>>(
      `${this.apiBase}/type/add`,
      payload,
    );
  }

  updateType(
    id: string,
    payload: Partial<SaveAttributeTypePayload>,
  ): Observable<ResponsePayload<AttributeTypeItem>> {
    return this.http.put<ResponsePayload<AttributeTypeItem>>(
      `${this.apiBase}/type/update/${id}`,
      payload,
    );
  }

  setTypeActive(
    id: string,
    isActive: boolean,
    reason?: string,
  ): Observable<ResponsePayload<AttributeTypeItem>> {
    return this.http.put<ResponsePayload<AttributeTypeItem>>(
      `${this.apiBase}/type/set-active/${id}`,
      reason ? { isActive, reason } : { isActive },
    );
  }

  getAllValues(
    filter: FilterAttributeValuePayload = {},
  ): Observable<ResponsePayload<AttributeValueItem[]>> {
    return this.http.post<ResponsePayload<AttributeValueItem[]>>(
      `${this.apiBase}/value/get-all`,
      filter,
    );
  }

  getValueById(id: string): Observable<ResponsePayload<AttributeValueItem>> {
    return this.http.get<ResponsePayload<AttributeValueItem>>(
      `${this.apiBase}/value/get-by-id/${id}`,
    );
  }

  createValue(
    payload: SaveAttributeValuePayload,
  ): Observable<ResponsePayload<AttributeValueItem>> {
    return this.http.post<ResponsePayload<AttributeValueItem>>(
      `${this.apiBase}/value/add`,
      payload,
    );
  }

  quickAddValue(
    payload: QuickAddAttributeValuePayload,
  ): Observable<ResponsePayload<AttributeValueItem>> {
    return this.http.post<ResponsePayload<AttributeValueItem>>(
      `${this.apiBase}/value/quick-add`,
      payload,
    );
  }

  updateValue(
    id: string,
    payload: UpdateAttributeValuePayload,
  ): Observable<ResponsePayload<AttributeValueItem>> {
    return this.http.put<ResponsePayload<AttributeValueItem>>(
      `${this.apiBase}/value/update/${id}`,
      payload,
    );
  }

  setValueActive(
    id: string,
    isActive: boolean,
    reason?: string,
  ): Observable<ResponsePayload<AttributeValueItem>> {
    return this.http.put<ResponsePayload<AttributeValueItem>>(
      `${this.apiBase}/value/set-active/${id}`,
      reason ? { isActive, reason } : { isActive },
    );
  }
}
