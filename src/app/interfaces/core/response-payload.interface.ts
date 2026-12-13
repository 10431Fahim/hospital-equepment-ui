export interface ResponsePayload<T = any> {
  success: boolean;
  data?: T;
  count?: number;
  message?: string;
}
