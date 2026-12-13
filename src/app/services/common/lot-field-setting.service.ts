import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AddCustomLotFieldPayload,
  DeactivateCustomLotFieldPayload,
  EffectiveLotFieldSetting,
  UpdateCustomLotFieldPayload,
  UpdateLotFieldSettingPayload,
} from '../../interfaces/common/lot-field-setting.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class LotFieldSettingService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/lot-field-setting`;

  getByCategory(
    categoryId: string,
  ): Observable<ResponsePayload<EffectiveLotFieldSetting>> {
    return this.http.get<ResponsePayload<EffectiveLotFieldSetting>>(
      `${this.apiBase}/get-by-category/${categoryId}`,
    );
  }

  updateSetting(
    categoryId: string,
    payload: UpdateLotFieldSettingPayload,
  ): Observable<ResponsePayload<EffectiveLotFieldSetting>> {
    return this.http.put<ResponsePayload<EffectiveLotFieldSetting>>(
      `${this.apiBase}/update/${categoryId}`,
      payload,
    );
  }

  addCustomField(
    payload: AddCustomLotFieldPayload,
  ): Observable<ResponsePayload<EffectiveLotFieldSetting>> {
    return this.http.post<ResponsePayload<EffectiveLotFieldSetting>>(
      `${this.apiBase}/add-custom-field`,
      payload,
    );
  }

  updateCustomField(
    payload: UpdateCustomLotFieldPayload,
  ): Observable<ResponsePayload<EffectiveLotFieldSetting>> {
    return this.http.put<ResponsePayload<EffectiveLotFieldSetting>>(
      `${this.apiBase}/update-custom-field`,
      payload,
    );
  }

  deactivateCustomField(
    payload: DeactivateCustomLotFieldPayload,
  ): Observable<ResponsePayload<EffectiveLotFieldSetting>> {
    return this.http.put<ResponsePayload<EffectiveLotFieldSetting>>(
      `${this.apiBase}/deactivate-custom-field`,
      payload,
    );
  }
}
