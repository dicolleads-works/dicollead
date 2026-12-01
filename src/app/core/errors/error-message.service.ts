import { HttpErrorResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ApiValidationProblem } from "../api/api-error.model";
import { ApplicationError } from "./application-error.model";
@Injectable({ providedIn: "root" })
export class ErrorMessageService {
  map(error: HttpErrorResponse): ApplicationError {
    const b = (
      error.error && typeof error.error === "object" ? error.error : null
    ) as ApiValidationProblem | null;
    return {
      status: error.status,
      code: b?.code,
      message: b?.detail || b?.title || this.message(error.status),
      validationErrors: b?.errors,
      correlationId:
        b?.correlationId || error.headers?.get("x-correlation-id") || undefined,
    };
  }
  private message(s: number): string {
    if (s === 0)
      return "The server is unavailable. Check your connection and try again.";
    if (s === 400) return "The request is invalid.";
    if (s === 401) return "Your session has expired. Sign in again.";
    if (s === 403) return "You do not have permission.";
    if (s === 404) return "The requested item was not found.";
    if (s === 409) return "The item changed elsewhere. Refresh and retry.";
    if (s === 422) return "Some fields contain invalid values.";
    if (s === 429) return "Too many requests. Try again later.";
    if (s >= 500) return "The server could not complete the request.";
    return "The request could not be completed.";
  }
}
