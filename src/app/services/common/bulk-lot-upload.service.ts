import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  BulkLotPreviewResult,
  ConfirmBulkLotUploadPayload,
} from '../../interfaces/common/bulk-lot-upload.interface';
import { PurchaseReceiptItem } from '../../interfaces/common/purchase-receipt.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class BulkLotUploadService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/bulk-lot-upload`;

  downloadTemplate(categoryId: string): Observable<HttpResponse<Blob>> {
    return this.http.get(`${this.apiBase}/template/${categoryId}`, {
      observe: 'response',
      responseType: 'blob',
    });
  }

  previewUpload(
    file: File,
    categoryId: string,
    warehouseId?: string,
  ): Observable<ResponsePayload<BulkLotPreviewResult>> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('categoryId', categoryId);
    if (warehouseId) {
      formData.append('warehouse', warehouseId);
    }

    return this.http.post<ResponsePayload<BulkLotPreviewResult>>(
      `${this.apiBase}/preview`,
      formData,
    );
  }

  confirmUpload(
    payload: ConfirmBulkLotUploadPayload,
  ): Observable<ResponsePayload<PurchaseReceiptItem>> {
    return this.http.post<ResponsePayload<PurchaseReceiptItem>>(
      `${this.apiBase}/confirm`,
      payload,
    );
  }
}
