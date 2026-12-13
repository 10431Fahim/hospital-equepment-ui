import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  FilterTechnicianPayload,
  QuickAddTechnicianPayload,
  SaveTechnicianPayload,
  TechnicianItem,
} from '../../interfaces/common/technician.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class TechnicianService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/technician`;

  getAllTechnicians(
    filter: FilterTechnicianPayload = {},
  ): Observable<ResponsePayload<TechnicianItem[]>> {
    return this.http.post<ResponsePayload<TechnicianItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getTechnicianById(id: string): Observable<ResponsePayload<TechnicianItem>> {
    return this.http.get<ResponsePayload<TechnicianItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createTechnician(
    payload: SaveTechnicianPayload,
  ): Observable<ResponsePayload<TechnicianItem>> {
    return this.http.post<ResponsePayload<TechnicianItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  updateTechnician(
    id: string,
    payload: SaveTechnicianPayload,
  ): Observable<ResponsePayload<TechnicianItem>> {
    return this.http.put<ResponsePayload<TechnicianItem>>(
      `${this.apiBase}/update/${id}`,
      payload,
    );
  }

  setTechnicianActive(
    id: string,
    isActive: boolean,
  ): Observable<ResponsePayload<TechnicianItem>> {
    return this.http.put<ResponsePayload<TechnicianItem>>(
      `${this.apiBase}/set-active/${id}`,
      { isActive },
    );
  }

  quickAddTechnician(
    payload: QuickAddTechnicianPayload,
  ): Observable<ResponsePayload<TechnicianItem>> {
    return this.http.post<ResponsePayload<TechnicianItem>>(
      `${this.apiBase}/quick-add`,
      payload,
    );
  }
}
