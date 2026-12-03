import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError, TimeoutError } from 'rxjs';
import { ErrorMessageService } from '../errors/error-message.service';
import { NotificationService } from '../notifications/notification.service';
import { SKIP_ERROR_NOTIFICATION } from './auth-context';

export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const mapper = inject(ErrorMessageService);
  const notifications = inject(NotificationService);
  return next(request).pipe(catchError((error: unknown) => {
    const result = error instanceof TimeoutError
      ? { status: 0, code: 'REQUEST_TIMEOUT', message: 'The request timed out. Try again.' }
      : mapper.map(error as HttpErrorResponse);
    if (!request.context.get(SKIP_ERROR_NOTIFICATION)) {
      notifications.error('Request failed', result.message);
    }
    return throwError(() => result);
  }));
};
