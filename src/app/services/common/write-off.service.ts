import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CancelWriteOffPayload,
  CreateWriteOffPayload,
  FilterWriteOffPayload,
  WriteOffItem,
} from '../../interfaces/common/write-off.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class WriteOffService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/write-off`;

  getAllWriteOffs(
    filter: FilterWriteOffPayload = {},
  ): Observable<ResponsePayload<WriteOffItem[]>> {
    return this.http.post<ResponsePayload<WriteOffItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getWriteOffById(id: string): Observable<ResponsePayload<WriteOffItem>> {
    return this.http.get<ResponsePayload<WriteOffItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createWriteOff(
    payload: CreateWriteOffPayload,
  ): Observable<ResponsePayload<WriteOffItem>> {
    return this.http.post<ResponsePayload<WriteOffItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  cancelWriteOff(
    id: string,
    payload: CancelWriteOffPayload,
  ): Observable<ResponsePayload<WriteOffItem>> {
    return this.http.put<ResponsePayload<WriteOffItem>>(
      `${this.apiBase}/cancel/${id}`,
      payload,
    );
  }
}
