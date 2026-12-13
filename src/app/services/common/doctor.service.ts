import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  DoctorItem,
  FilterDoctorPayload,
  QuickAddDoctorPayload,
  SaveDoctorPayload,
} from '../../interfaces/common/doctor.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class DoctorService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/doctor`;

  getAllDoctors(
    filter: FilterDoctorPayload = {},
  ): Observable<ResponsePayload<DoctorItem[]>> {
    return this.http.post<ResponsePayload<DoctorItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getDoctorById(id: string): Observable<ResponsePayload<DoctorItem>> {
    return this.http.get<ResponsePayload<DoctorItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createDoctor(
    payload: SaveDoctorPayload,
  ): Observable<ResponsePayload<DoctorItem>> {
    return this.http.post<ResponsePayload<DoctorItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  updateDoctor(
    id: string,
    payload: SaveDoctorPayload,
  ): Observable<ResponsePayload<DoctorItem>> {
    return this.http.put<ResponsePayload<DoctorItem>>(
      `${this.apiBase}/update/${id}`,
      payload,
    );
  }

  setDoctorActive(
    id: string,
    isActive: boolean,
  ): Observable<ResponsePayload<DoctorItem>> {
    return this.http.put<ResponsePayload<DoctorItem>>(
      `${this.apiBase}/set-active/${id}`,
      { isActive },
    );
  }

  quickAddDoctor(
    payload: QuickAddDoctorPayload,
  ): Observable<ResponsePayload<DoctorItem>> {
    return this.http.post<ResponsePayload<DoctorItem>>(
      `${this.apiBase}/quick-add`,
      payload,
    );
  }
}
