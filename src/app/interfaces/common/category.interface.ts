import { AttributeTypeSummary } from './attribute.interface';

export interface CategoryParentSummary {
  _id: string;
  name: string;
}

export interface CategoryItem {
  _id: string;
  name: string;
  parent?: string | CategoryParentSummary | null;
  attributes: Array<string | AttributeTypeSummary>;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryTreeNode {
  category: CategoryItem;
  children: CategoryItem[];
}

export interface FilterCategoryPayload {
  page?: number;
  pageSize?: number;
  search?: string;
  parent?: string | null;
  topLevelOnly?: boolean;
  isActive?: boolean;
}

export interface SaveCategoryPayload {
  name: string;
  parent?: string | null;
  attributes?: string[];
}
