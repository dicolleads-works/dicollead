import { HttpContextToken } from '@angular/common/http';
export const SKIP_AUTH = new HttpContextToken<boolean>(() => false);
export const SKIP_ERROR_NOTIFICATION = new HttpContextToken<boolean>(() => false);
export const WITH_CREDENTIALS = new HttpContextToken<boolean>(() => false);
export const SKIP_UNAUTHORIZED_REDIRECT = new HttpContextToken<boolean>(() => false);
