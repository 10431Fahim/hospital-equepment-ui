import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AuditLogItem,
  FilterAuditLogPayload,
} from '../../interfaces/common/audit-log.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class AuditLogService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/audit-log`;

  getAllAuditLogs(
    filter: FilterAuditLogPayload = {},
  ): Observable<ResponsePayload<AuditLogItem[]>> {
    return this.http.post<ResponsePayload<AuditLogItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }
}
