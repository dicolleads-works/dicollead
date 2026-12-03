import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError, TimeoutError } from 'rxjs';
import { AuthStateService } from '../auth/auth-state.service';
import { ErrorMessageService } from '../errors/error-message.service';
import { NotificationService } from '../notifications/notification.service';
import { SKIP_ERROR_NOTIFICATION, SKIP_UNAUTHORIZED_REDIRECT } from './auth-context';

export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const mapper = inject(ErrorMessageService);
  const notifications = inject(NotificationService);
  const authState = inject(AuthStateService);
  const router = inject(Router);

  return next(request).pipe(catchError((error: unknown) => {
    const result = error instanceof TimeoutError
      ? { status: 0, code: 'REQUEST_TIMEOUT', message: 'The request timed out. Try again.' }
      : mapper.map(error as HttpErrorResponse);

    if (result.status === 401 && !request.context.get(SKIP_UNAUTHORIZED_REDIRECT)) {
      const returnUrl = router.url.startsWith('/auth') ? '/tasks' : router.url;
      authState.clear();
      void router.navigate(['/auth/login'], { queryParams: { returnUrl } });
    }

    if (!request.context.get(SKIP_ERROR_NOTIFICATION)) {
      notifications.error('Request failed', result.message);
    }
    return throwError(() => result);
  }));
};
