import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ReportExportDescriptor } from '../../interfaces/common/report.interface';

@Injectable({
  providedIn: 'root',
})
export class ExportService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/export`;

  exportExcel(
    descriptor: ReportExportDescriptor,
    filename?: string,
  ): Observable<Blob> {
    return this.http
      .post(`${this.apiBase}/excel`, descriptor, { responseType: 'blob' })
      .pipe(
        tap((blob) => {
          this.downloadBlob(
            blob,
            this.buildFilename(filename ?? descriptor.title, 'xlsx'),
          );
        }),
      );
  }

  exportPdf(
    descriptor: ReportExportDescriptor,
    filename?: string,
  ): Observable<Blob> {
    return this.http
      .post(`${this.apiBase}/pdf`, descriptor, { responseType: 'blob' })
      .pipe(
        tap((blob) => {
          this.downloadBlob(
            blob,
            this.buildFilename(filename ?? descriptor.title, 'pdf'),
          );
        }),
      );
  }

  downloadBlob(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  private buildFilename(base: string, ext: 'xlsx' | 'pdf'): string {
    const slug = (base || 'report')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    const dateStamp = new Date().toISOString().slice(0, 10);
    return `${slug || 'report'}-${dateStamp}.${ext}`;
  }
}
