import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  FilterHospitalPayload,
  HospitalItem,
  SaveHospitalPayload,
} from '../../interfaces/common/hospital.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class HospitalService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/hospital`;

  getAllHospitals(
    filter: FilterHospitalPayload = {},
  ): Observable<ResponsePayload<HospitalItem[]>> {
    return this.http.post<ResponsePayload<HospitalItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getHospitalById(id: string): Observable<ResponsePayload<HospitalItem>> {
    return this.http.get<ResponsePayload<HospitalItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createHospital(
    payload: SaveHospitalPayload,
  ): Observable<ResponsePayload<HospitalItem>> {
    return this.http.post<ResponsePayload<HospitalItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  updateHospital(
    id: string,
    payload: SaveHospitalPayload,
  ): Observable<ResponsePayload<HospitalItem>> {
    return this.http.put<ResponsePayload<HospitalItem>>(
      `${this.apiBase}/update/${id}`,
      payload,
    );
  }

  setHospitalActive(
    id: string,
    isActive: boolean,
  ): Observable<ResponsePayload<HospitalItem>> {
    return this.http.put<ResponsePayload<HospitalItem>>(
      `${this.apiBase}/set-active/${id}`,
      { isActive },
    );
  }
}
