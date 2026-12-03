import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { DeviceMetadata } from './auth.models';

@Injectable({ providedIn: 'root' })
export class DeviceService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  getMetadata(): DeviceMetadata {
    if (!isPlatformBrowser(this.platformId) || !this.document.defaultView) {
      return { name: 'Unknown device', platform: 'unknown', browser: 'unknown' };
    }
    const navigatorRef = this.document.defaultView.navigator;
    const userAgent = navigatorRef.userAgent;
    return {
      name: this.deviceName(userAgent),
      platform: navigatorRef.platform || 'unknown',
      browser: this.browserName(userAgent),
    };
  }

  private deviceName(userAgent: string): string {
    if (/Android/i.test(userAgent)) return 'Android device';
    if (/iPhone|iPad/i.test(userAgent)) return 'Apple mobile device';
    if (/Windows/i.test(userAgent)) return 'Windows device';
    if (/Macintosh/i.test(userAgent)) return 'Mac device';
    if (/Linux/i.test(userAgent)) return 'Linux device';
    return 'Web browser';
  }

  private browserName(userAgent: string): string {
    if (/Edg\//.test(userAgent)) return 'Microsoft Edge';
    if (/Chrome\//.test(userAgent)) return 'Google Chrome';
    if (/Firefox\//.test(userAgent)) return 'Mozilla Firefox';
    if (/Safari\//.test(userAgent)) return 'Apple Safari';
    return 'Unknown browser';
  }
}
