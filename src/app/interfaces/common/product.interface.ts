import { AttributeTypeSummary } from './attribute.interface';

export interface ProductCategorySummary {
  _id: string;
  name: string;
  parent?: string | { _id: string; name: string } | null;
  attributes?: Array<string | AttributeTypeSummary>;
}

export interface ProductItem {
  _id: string;
  name: string;
  code: string;
  category: string | ProductCategorySummary;
  subCategory?: string | ProductCategorySummary | null;
  brand: string;
  model: string;
  unit: string;
  defaultSellingPrice: number;
  reorderLevel: number;
  isActive: boolean;
  photo: string;
  note: string;
  serialTracking: boolean | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface FilterProductPayload {
  page?: number;
  pageSize?: number;
  search?: string;
  category?: string;
  subCategory?: string;
  isActive?: boolean;
}

export interface SaveProductPayload {
  name: string;
  code?: string;
  category: string;
  subCategory?: string | null;
  brand?: string;
  model?: string;
  unit?: string;
  defaultSellingPrice?: number;
  reorderLevel?: number;
  photo?: string;
  note?: string;
  serialTracking?: boolean | null;
}

export interface AttributeValueSummary {
  _id: string;
  value: string;
  sortOrder?: number;
}

export interface VariantAttributeValueItem {
  attributeType: string | AttributeTypeSummary;
  attributeValue: string | AttributeValueSummary;
}

export interface VariantAttributeValueInput {
  attributeType: string;
  attributeValue: string;
}

export interface ProductVariantItem {
  _id: string;
  product: string;
  attributeValues: VariantAttributeValueItem[];
  sizeLabel: string;
  combinationKey: string;
  sku: string;
  reorderLevel: number | null;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface FilterProductVariantPayload {
  page?: number;
  pageSize?: number;
  isActive?: boolean;
}

export interface SaveProductVariantPayload {
  product: string;
  attributeValues?: VariantAttributeValueInput[];
  sku?: string;
  reorderLevel?: number | null;
}

export interface UpdateProductVariantPayload {
  attributeValues?: VariantAttributeValueInput[];
  sku?: string;
  reorderLevel?: number | null;
}
