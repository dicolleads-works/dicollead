import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { timeout } from "rxjs";
import { APP_CONFIG } from "../config/app-config";
export const timeoutInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(timeout(inject(APP_CONFIG).requestTimeoutMs));
