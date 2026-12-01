import {
  HttpClient,
  HttpContext,
  HttpHeaders,
  HttpParams,
} from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { APP_CONFIG } from "../config/app-config";
export interface ApiRequestOptions {
  params?: Record<string, string | number | boolean | null | undefined>;
  headers?: HttpHeaders | Record<string, string>;
  context?: HttpContext;
}
@Injectable({ providedIn: "root" })
export class ApiClientService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(APP_CONFIG);
  get<T>(p: string, o: ApiRequestOptions = {}) {
    return this.http.get<T>(this.url(p), this.options(o));
  }
  post<T>(p: string, b: unknown, o: ApiRequestOptions = {}) {
    return this.http.post<T>(this.url(p), b, this.options(o));
  }
  put<T>(p: string, b: unknown, o: ApiRequestOptions = {}) {
    return this.http.put<T>(this.url(p), b, this.options(o));
  }
  patch<T>(p: string, b: unknown, o: ApiRequestOptions = {}) {
    return this.http.patch<T>(this.url(p), b, this.options(o));
  }
  delete<T>(p: string, o: ApiRequestOptions = {}) {
    return this.http.delete<T>(this.url(p), this.options(o));
  }
  private url(p: string) {
    return `${this.config.apiBaseUrl.replace(/\/+$/, "")}/${p.replace(/^\//, "")}`;
  }
  private options(o: ApiRequestOptions) {
    const params = new HttpParams({
      fromObject: Object.fromEntries(
        Object.entries(o.params ?? {})
          .filter(([, v]) => v !== null && v !== undefined)
          .map(([k, v]) => [k, String(v)]),
      ),
    });
    return { params, headers: o.headers, context: o.context };
  }
}
