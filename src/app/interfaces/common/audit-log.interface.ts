export interface AuditLogUserRef {
  _id?: string;
  name?: string;
  email?: string;
  role?: string;
}

export interface AuditLogItem {
  _id: string;
  createdAt?: string;
  timestamp?: string;
  userId?: string | AuditLogUserRef | null;
  userName?: string | null;
  userEmail?: string | null;
  userRole?: string | null;
  module: string;
  action: string;
  documentNo?: string | null;
  documentId?: string | null;
  reason?: string | null;
  oldValue?: Record<string, unknown> | null;
  newValue?: Record<string, unknown> | null;
}

export interface FilterAuditLogPayload {
  page?: number;
  pageSize?: number;
  fromDate?: string;
  toDate?: string;
  userId?: string;
  module?: string;
  action?: string;
  documentNo?: string;
  search?: string;
}
