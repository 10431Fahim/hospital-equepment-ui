import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  BackupHistoryItem,
  CreateSavedFilterPayload,
  GlobalSearchResponseData,
  NotificationsResponseData,
  SavedFilter,
  UpdateSavedFilterPayload,
} from '../../interfaces/common/platform-tools.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class PlatformToolsService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/platform-tools`;

  search(q: string): Observable<ResponsePayload<GlobalSearchResponseData>> {
    return this.http.post<ResponsePayload<GlobalSearchResponseData>>(
      `${this.apiBase}/search`,
      { q },
    );
  }

  getNotifications(
    asOfDate?: string,
  ): Observable<ResponsePayload<NotificationsResponseData>> {
    let params = new HttpParams();
    if (asOfDate) {
      params = params.set('asOfDate', asOfDate);
    }
    return this.http.get<ResponsePayload<NotificationsResponseData>>(
      `${this.apiBase}/notifications`,
      { params },
    );
  }

  getSavedFilters(module?: string): Observable<ResponsePayload<SavedFilter[]>> {
    return this.http.post<ResponsePayload<SavedFilter[]>>(
      `${this.apiBase}/saved-filters/get-all`,
      module ? { module } : {},
    );
  }

  addSavedFilter(
    payload: CreateSavedFilterPayload,
  ): Observable<ResponsePayload<SavedFilter>> {
    return this.http.post<ResponsePayload<SavedFilter>>(
      `${this.apiBase}/saved-filters/add`,
      payload,
    );
  }

  updateSavedFilter(
    id: string,
    payload: UpdateSavedFilterPayload,
  ): Observable<ResponsePayload<SavedFilter>> {
    return this.http.put<ResponsePayload<SavedFilter>>(
      `${this.apiBase}/saved-filters/update/${id}`,
      payload,
    );
  }

  deleteSavedFilter(id: string): Observable<ResponsePayload<SavedFilter>> {
    return this.http.delete<ResponsePayload<SavedFilter>>(
      `${this.apiBase}/saved-filters/delete/${id}`,
    );
  }

  exportBackup(): Observable<HttpResponse<Blob>> {
    return this.http.post(
      `${this.apiBase}/backup/export`,
      {},
      {
        responseType: 'blob',
        observe: 'response',
      },
    );
  }

  getBackupHistory(): Observable<ResponsePayload<BackupHistoryItem[]>> {
    return this.http.get<ResponsePayload<BackupHistoryItem[]>>(
      `${this.apiBase}/backup/history`,
    );
  }
}
