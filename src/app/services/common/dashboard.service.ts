import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  DashboardCharts,
  DashboardSummary,
} from '../../interfaces/common/dashboard.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/dashboard`;

  getSummary(options?: {
    asOfDate?: string;
    topLimit?: number;
  }): Observable<ResponsePayload<DashboardSummary>> {
    let params = new HttpParams();
    if (options?.asOfDate) {
      params = params.set('asOfDate', options.asOfDate);
    }
    if (options?.topLimit !== undefined) {
      params = params.set('topLimit', String(options.topLimit));
    }
    return this.http.get<ResponsePayload<DashboardSummary>>(
      `${this.apiBase}/summary`,
      { params },
    );
  }

  getCharts(options?: {
    asOfDate?: string;
    months?: number;
  }): Observable<ResponsePayload<DashboardCharts>> {
    let params = new HttpParams();
    if (options?.asOfDate) {
      params = params.set('asOfDate', options.asOfDate);
    }
    if (options?.months !== undefined) {
      params = params.set('months', String(options.months));
    }
    return this.http.get<ResponsePayload<DashboardCharts>>(
      `${this.apiBase}/charts`,
      { params },
    );
  }
}
