export type LotFieldType = 'text' | 'number' | 'date' | 'boolean' | 'list';

export interface LotFieldConfig {
  key: string;
  label: string;
  enabled: boolean;
  required: boolean;
  type: LotFieldType;
  options: string[];
  isCustom?: boolean;
  isActive?: boolean;
}

export interface EffectiveLotFieldSetting {
  category: string;
  fields: LotFieldConfig[];
  serialTracking: boolean;
  isDefault: boolean;
}

export interface UpdateLotFieldSettingPayload {
  fields: LotFieldConfig[];
  serialTracking?: boolean;
}

export interface AddCustomLotFieldPayload {
  categoryId: string;
  label: string;
  type: LotFieldType;
  options?: string[];
  enabled?: boolean;
  required?: boolean;
  key?: string;
}

export interface UpdateCustomLotFieldPayload {
  categoryId: string;
  key: string;
  label?: string;
  type?: LotFieldType;
  options?: string[];
  enabled?: boolean;
  required?: boolean;
  isActive?: boolean;
}

export interface DeactivateCustomLotFieldPayload {
  categoryId: string;
  key: string;
  reason?: string;
}
