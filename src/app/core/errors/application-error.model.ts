export interface ApplicationError {
  status: number;
  code?: string;
  message: string;
  validationErrors?: Record<string, string[]>;
  correlationId?: string;
}
