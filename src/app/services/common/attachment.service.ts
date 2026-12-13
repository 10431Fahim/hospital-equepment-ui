import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AttachmentItem,
  GetAttachmentsByDocumentPayload,
  LinkAttachmentPayload,
  UploadAttachmentMeta,
} from '../../interfaces/common/attachment.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class AttachmentService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/attachment`;

  upload(
    files: File[],
    meta: UploadAttachmentMeta = {},
  ): Observable<ResponsePayload<AttachmentItem[]>> {
    const formData = new FormData();
    for (const file of files) {
      formData.append('files', file, file.name);
    }
    if (meta.linkedModule?.trim()) {
      formData.append('linkedModule', meta.linkedModule.trim());
    }
    if (meta.linkedId?.trim()) {
      formData.append('linkedId', meta.linkedId.trim());
    }

    return this.http.post<ResponsePayload<AttachmentItem[]>>(
      `${this.apiBase}/upload`,
      formData,
    );
  }

  link(payload: LinkAttachmentPayload): Observable<ResponsePayload<AttachmentItem[]>> {
    return this.http.post<ResponsePayload<AttachmentItem[]>>(
      `${this.apiBase}/link`,
      payload,
    );
  }

  getByDocument(
    payload: GetAttachmentsByDocumentPayload,
  ): Observable<ResponsePayload<AttachmentItem[]>> {
    return this.http.post<ResponsePayload<AttachmentItem[]>>(
      `${this.apiBase}/get-by-document`,
      payload,
    );
  }

  cancel(id: string, reason = 'Removed by user'): Observable<ResponsePayload<AttachmentItem>> {
    return this.http.put<ResponsePayload<AttachmentItem>>(
      `${this.apiBase}/cancel/${id}`,
      { reason },
    );
  }

  resolveUrl(url?: string | null): string {
    const raw = (url || '').trim();
    if (!raw) {
      return '';
    }
    if (
      raw.startsWith('http://') ||
      raw.startsWith('https://') ||
      raw.startsWith('data:') ||
      raw.startsWith('blob:')
    ) {
      return raw;
    }
    const base = environment.apiBaseLink.replace(/\/+$/, '');
    const path = raw.startsWith('/') ? raw : `/${raw}`;
    return `${base}${path}`;
  }
}
