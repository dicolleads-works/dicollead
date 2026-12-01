import { ApplicationConfig } from "@angular/core";
import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { provideRouter, withInMemoryScrolling } from "@angular/router";
import { routes } from "./app.routes";
import { APP_CONFIG, appConfigValue } from "./core/config/app-config";
import { authInterceptor } from "./core/interceptors/auth.interceptor";
import { loadingInterceptor } from "./core/interceptors/loading.interceptor";
import { timeoutInterceptor } from "./core/interceptors/timeout.interceptor";
import { errorInterceptor } from "./core/interceptors/error.interceptor";
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: "top" }),
    ),
    provideHttpClient(
      withInterceptors([
        authInterceptor,
        loadingInterceptor,
        timeoutInterceptor,
        errorInterceptor,
      ]),
    ),
    { provide: APP_CONFIG, useValue: appConfigValue },
  ],
};
