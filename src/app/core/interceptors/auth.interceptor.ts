import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { TokenService } from '../auth/token.service';
import { SKIP_AUTH, WITH_CREDENTIALS } from './auth-context';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const token = inject(TokenService).get();
  let updated = request;

  if (request.context.get(WITH_CREDENTIALS)) {
    updated = updated.clone({ withCredentials: true });
  }
  if (token && !request.context.get(SKIP_AUTH)) {
    updated = updated.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }
  return next(updated);
};
