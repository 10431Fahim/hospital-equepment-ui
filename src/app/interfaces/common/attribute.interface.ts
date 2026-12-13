export type AttributeValueType = 'number' | 'list';

export interface AttributeTypeSummary {
  _id: string;
  name: string;
  unit?: string;
  type: AttributeValueType;
  sortOrder: number;
}

export interface AttributeTypeItem {
  _id: string;
  name: string;
  unit?: string;
  type: AttributeValueType;
  sortOrder: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface FilterAttributeTypePayload {
  page?: number;
  pageSize?: number;
  search?: string;
  type?: AttributeValueType;
  isActive?: boolean;
}

export interface SaveAttributeTypePayload {
  name: string;
  unit?: string;
  type?: AttributeValueType;
  sortOrder?: number;
}

export interface AttributeValueItem {
  _id: string;
  attributeType: string | AttributeTypeSummary;
  value: string;
  sortOrder: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface FilterAttributeValuePayload {
  page?: number;
  pageSize?: number;
  attributeType?: string;
  search?: string;
  isActive?: boolean;
}

export interface SaveAttributeValuePayload {
  attributeType: string;
  value: string;
  sortOrder?: number;
}

export interface QuickAddAttributeValuePayload {
  attributeType: string;
  value: string;
  sortOrder?: number;
}

export interface UpdateAttributeValuePayload {
  value?: string;
  sortOrder?: number;
}
