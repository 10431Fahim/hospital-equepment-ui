import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AlertSetting,
  CompanyProfile,
  CreateDocumentNumberPayload,
  DocumentNumber,
  FinancialYear,
  PaymentMethodItem,
  SaveAlertSettingPayload,
  SaveCompanyProfilePayload,
  SaveFinancialYearPayload,
  SavePaymentMethodPayload,
  SaveUnitPayload,
  SaveWarehousePayload,
  SetupFilterPayload,
  UnitItem,
  UpdateDocumentNumberPayload,
  WarehouseItem,
} from '../../interfaces/common/setup.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class SetupService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api`;

  readonly companyProfile = signal<CompanyProfile | null>(null);

  private getAll<T>(
    resource: string,
    filter: SetupFilterPayload = {},
  ): Observable<ResponsePayload<T[]>> {
    return this.http.post<ResponsePayload<T[]>>(
      `${this.apiBase}/${resource}/get-all`,
      filter,
    );
  }

  private add<T, P>(
    resource: string,
    payload: P,
  ): Observable<ResponsePayload<T>> {
    return this.http.post<ResponsePayload<T>>(
      `${this.apiBase}/${resource}/add`,
      payload,
    );
  }

  private update<T, P>(
    resource: string,
    id: string,
    payload: P,
  ): Observable<ResponsePayload<T>> {
    return this.http.put<ResponsePayload<T>>(
      `${this.apiBase}/${resource}/update/${id}`,
      payload,
    );
  }

  private setActive<T>(
    resource: string,
    id: string,
    isActive: boolean,
  ): Observable<ResponsePayload<T>> {
    return this.http.put<ResponsePayload<T>>(
      `${this.apiBase}/${resource}/set-active/${id}`,
      { isActive },
    );
  }

  // --- Company Profile ---
  getCompanyProfiles(filter: SetupFilterPayload = {}) {
    return this.getAll<CompanyProfile>('company-profile', filter).pipe(
      tap((res) => {
        const list = res.data ?? [];
        const active = list.find((item) => item.isActive) ?? list[0] ?? null;
        if (active) {
          this.companyProfile.set(active);
        }
      }),
    );
  }

  loadActiveCompanyProfile(): void {
    this.getCompanyProfiles({ pageSize: 10 }).subscribe({
      error: () => {
        // Silent fallback in shell when profile is not yet configured
      },
    });
  }

  addCompanyProfile(payload: SaveCompanyProfilePayload) {
    return this.add<CompanyProfile, SaveCompanyProfilePayload>(
      'company-profile',
      payload,
    ).pipe(
      tap((res) => {
        if (res.data) {
          this.companyProfile.set(res.data);
        }
      }),
    );
  }

  updateCompanyProfile(
    id: string,
    payload: Partial<SaveCompanyProfilePayload>,
  ) {
    return this.update<CompanyProfile, Partial<SaveCompanyProfilePayload>>(
      'company-profile',
      id,
      payload,
    ).pipe(
      tap((res) => {
        if (res.data) {
          this.companyProfile.set(res.data);
        }
      }),
    );
  }

  // --- Financial Year ---
  getFinancialYears(filter: SetupFilterPayload = {}) {
    return this.getAll<FinancialYear>('financial-year', filter);
  }

  addFinancialYear(payload: SaveFinancialYearPayload) {
    return this.add<FinancialYear, SaveFinancialYearPayload>(
      'financial-year',
      payload,
    );
  }

  updateFinancialYear(id: string, payload: Partial<SaveFinancialYearPayload>) {
    return this.update<FinancialYear, Partial<SaveFinancialYearPayload>>(
      'financial-year',
      id,
      payload,
    );
  }

  setFinancialYearActive(id: string, isActive: boolean) {
    return this.setActive<FinancialYear>('financial-year', id, isActive);
  }

  // --- Document Number ---
  getDocumentNumbers(filter: SetupFilterPayload = {}) {
    return this.getAll<DocumentNumber>('document-number', filter);
  }

  addDocumentNumber(payload: CreateDocumentNumberPayload) {
    return this.add<DocumentNumber, CreateDocumentNumberPayload>(
      'document-number',
      payload,
    );
  }

  updateDocumentNumber(id: string, payload: UpdateDocumentNumberPayload) {
    return this.update<DocumentNumber, UpdateDocumentNumberPayload>(
      'document-number',
      id,
      payload,
    );
  }

  setDocumentNumberActive(id: string, isActive: boolean) {
    return this.setActive<DocumentNumber>('document-number', id, isActive);
  }

  // --- Unit ---
  getUnits(filter: SetupFilterPayload = {}) {
    return this.getAll<UnitItem>('unit', filter);
  }

  addUnit(payload: SaveUnitPayload) {
    return this.add<UnitItem, SaveUnitPayload>('unit', payload);
  }

  updateUnit(id: string, payload: Partial<SaveUnitPayload>) {
    return this.update<UnitItem, Partial<SaveUnitPayload>>('unit', id, payload);
  }

  setUnitActive(id: string, isActive: boolean) {
    return this.setActive<UnitItem>('unit', id, isActive);
  }

  // --- Payment Method ---
  getPaymentMethods(filter: SetupFilterPayload = {}) {
    return this.getAll<PaymentMethodItem>('payment-method', filter);
  }

  addPaymentMethod(payload: SavePaymentMethodPayload) {
    return this.add<PaymentMethodItem, SavePaymentMethodPayload>(
      'payment-method',
      payload,
    );
  }

  updatePaymentMethod(id: string, payload: Partial<SavePaymentMethodPayload>) {
    return this.update<PaymentMethodItem, Partial<SavePaymentMethodPayload>>(
      'payment-method',
      id,
      payload,
    );
  }

  setPaymentMethodActive(id: string, isActive: boolean) {
    return this.setActive<PaymentMethodItem>('payment-method', id, isActive);
  }

  // --- Warehouse ---
  getWarehouses(filter: SetupFilterPayload = {}) {
    return this.getAll<WarehouseItem>('warehouse', filter);
  }

  addWarehouse(payload: SaveWarehousePayload) {
    return this.add<WarehouseItem, SaveWarehousePayload>('warehouse', payload);
  }

  updateWarehouse(id: string, payload: Partial<SaveWarehousePayload>) {
    return this.update<WarehouseItem, Partial<SaveWarehousePayload>>(
      'warehouse',
      id,
      payload,
    );
  }

  setWarehouseActive(id: string, isActive: boolean) {
    return this.setActive<WarehouseItem>('warehouse', id, isActive);
  }

  // --- Alert Setting ---
  getAlertSettings(filter: SetupFilterPayload = {}) {
    return this.getAll<AlertSetting>('alert-setting', filter);
  }

  addAlertSetting(payload: SaveAlertSettingPayload) {
    return this.add<AlertSetting, SaveAlertSettingPayload>(
      'alert-setting',
      payload,
    );
  }

  updateAlertSetting(id: string, payload: Partial<SaveAlertSettingPayload>) {
    return this.update<AlertSetting, Partial<SaveAlertSettingPayload>>(
      'alert-setting',
      id,
      payload,
    );
  }
}
