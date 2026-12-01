import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { catchError, throwError, TimeoutError } from "rxjs";
import { ErrorMessageService } from "../errors/error-message.service";
import { NotificationService } from "../notifications/notification.service";
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const mapper = inject(ErrorMessageService);
  const notices = inject(NotificationService);
  return next(req).pipe(
    catchError((e: unknown) => {
      const result =
        e instanceof TimeoutError
          ? {
              status: 0,
              code: "REQUEST_TIMEOUT",
              message: "The request timed out. Try again.",
            }
          : mapper.map(e as HttpErrorResponse);
      notices.error("Request failed", result.message);
      return throwError(() => result);
    }),
  );
};
