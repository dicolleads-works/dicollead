import { InjectionToken } from "@angular/core";
import { environment } from "../../../environments/environment";
export interface AppConfig {
  applicationName: string;
  apiBaseUrl: string;
  requestTimeoutMs: number;
}
export const APP_CONFIG = new InjectionToken<AppConfig>("APP_CONFIG");
export const appConfigValue: AppConfig = {
  applicationName: environment.applicationName,
  apiBaseUrl: environment.apiBaseUrl,
  requestTimeoutMs: environment.requestTimeoutMs,
};
