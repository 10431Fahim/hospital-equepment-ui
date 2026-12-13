import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ConfirmOpeningBalancesPayload,
  ConfirmOpeningBalancesResult,
  ConfirmOpeningStockPayload,
  ConfirmOpeningStockResult,
  ConfirmSalesSheetPayload,
  ConfirmSalesSheetResult,
  ImportType,
  OpeningBalancesPreviewResponse,
  OpeningStockPreviewResponse,
  SalesSheetPreviewResponse,
} from '../../interfaces/common/import.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';
import { ExportService } from './export.service';

@Injectable({
  providedIn: 'root',
})
export class ImportService {
  private readonly http = inject(HttpClient);
  private readonly exportService = inject(ExportService);
  private readonly apiBase = `${environment.apiBaseLink}/api/import`;

  downloadTemplate(type: ImportType): Observable<Blob> {
    return this.http
      .get(`${this.apiBase}/template/${type}`, { responseType: 'blob' })
      .pipe(
        tap((blob) => {
          this.exportService.downloadBlob(blob, `${type}-template.xlsx`);
        }),
      );
  }

  previewSalesSheet(
    file: File,
    statementMonth?: string,
  ): Observable<ResponsePayload<SalesSheetPreviewResponse>> {
    const formData = new FormData();
    formData.append('file', file);
    if (statementMonth) {
      formData.append('statementMonth', statementMonth);
    }
    return this.http.post<ResponsePayload<SalesSheetPreviewResponse>>(
      `${this.apiBase}/sales-sheet/preview`,
      formData,
    );
  }

  confirmSalesSheet(
    payload: ConfirmSalesSheetPayload,
  ): Observable<ResponsePayload<ConfirmSalesSheetResult>> {
    return this.http.post<ResponsePayload<ConfirmSalesSheetResult>>(
      `${this.apiBase}/sales-sheet/confirm`,
      payload,
    );
  }

  previewOpeningBalances(
    file: File,
  ): Observable<ResponsePayload<OpeningBalancesPreviewResponse>> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<ResponsePayload<OpeningBalancesPreviewResponse>>(
      `${this.apiBase}/opening-balances/preview`,
      formData,
    );
  }

  confirmOpeningBalances(
    payload: ConfirmOpeningBalancesPayload,
  ): Observable<ResponsePayload<ConfirmOpeningBalancesResult>> {
    return this.http.post<ResponsePayload<ConfirmOpeningBalancesResult>>(
      `${this.apiBase}/opening-balances/confirm`,
      payload,
    );
  }

  previewOpeningStock(
    file: File,
  ): Observable<ResponsePayload<OpeningStockPreviewResponse>> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<ResponsePayload<OpeningStockPreviewResponse>>(
      `${this.apiBase}/opening-stock/preview`,
      formData,
    );
  }

  confirmOpeningStock(
    payload: ConfirmOpeningStockPayload,
  ): Observable<ResponsePayload<ConfirmOpeningStockResult>> {
    return this.http.post<ResponsePayload<ConfirmOpeningStockResult>>(
      `${this.apiBase}/opening-stock/confirm`,
      payload,
    );
  }
}
