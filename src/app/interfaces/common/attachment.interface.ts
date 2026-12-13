export interface AttachmentUserSnapshot {
  id: string | null;
  name: string | null;
  role: string | null;
}

export interface AttachmentItem {
  _id?: string;
  originalName: string;
  url: string;
  mimeType: string;
  size: number;
  uploadedBy?: AttachmentUserSnapshot;
  linkedModule?: string | null;
  linkedId?: string | null;
  isCancelled?: boolean;
  cancelReason?: string | null;
  cancelledAt?: string | null;
  cancelledBy?: AttachmentUserSnapshot | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface UploadAttachmentMeta {
  linkedModule?: string;
  linkedId?: string;
}

export interface LinkAttachmentPayload {
  attachmentId?: string;
  attachmentIds?: string[];
  linkedModule: string;
  linkedId: string;
}

export interface GetAttachmentsByDocumentPayload {
  linkedModule: string;
  linkedId: string;
  includeCancelled?: boolean;
}
