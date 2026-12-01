export interface ApiResponse<T> {
  data: T;
  message?: string;
  correlationId?: string;
}
export interface PagedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
}
