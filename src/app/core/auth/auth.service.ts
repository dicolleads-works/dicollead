import { HttpContext } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom, Observable, tap } from 'rxjs';
import { ApiClientService } from '../api/api-client.service';
import { SKIP_AUTH, SKIP_ERROR_NOTIFICATION } from '../interceptors/auth-context';
import { AuthSession, AuthenticationStatus, OtpChallenge, RegisteredDevice, RegistrationTokenResponse, ResetTokenResponse } from './auth.models';
import { DeviceService } from './device.service';
import { TokenService } from './token.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiClientService);
  private readonly tokens = inject(TokenService);
  private readonly devices = inject(DeviceService);
  private readonly statusState = signal<AuthenticationStatus>('initializing');
  private readonly sessionState = signal<AuthSession | null>(null);

  readonly status = this.statusState.asReadonly();
  readonly session = this.sessionState.asReadonly();
  readonly user = computed(() => this.sessionState()?.user ?? null);
  readonly isAuthenticated = computed(() => this.statusState() === 'authenticated');

  async initialize(): Promise<void> {
    const context = new HttpContext().set(SKIP_AUTH, true).set(SKIP_ERROR_NOTIFICATION, true);
    try {
      const session = await firstValueFrom(this.api.post<AuthSession>('auth/refresh', {}, { context }));
      this.establishSession(session);
    } catch {
      this.clearSession();
    }
  }

  requestOtp(phoneNumber: string): Observable<OtpChallenge> {
    return this.api.post<OtpChallenge>('auth/otp/request', { phoneNumber }, { context: new HttpContext().set(SKIP_AUTH, true) });
  }
  verifyOtp(challengeId: string, otp: string): Observable<RegistrationTokenResponse> {
    return this.api.post<RegistrationTokenResponse>('auth/otp/verify', { challengeId, otp }, { context: new HttpContext().set(SKIP_AUTH, true) });
  }
  resendOtp(challengeId: string): Observable<OtpChallenge> {
    return this.api.post<OtpChallenge>('auth/otp/resend', { challengeId }, { context: new HttpContext().set(SKIP_AUTH, true) });
  }
  createPin(registrationToken: string, pin: string): Observable<void> {
    return this.api.post<void>('auth/pin', { registrationToken, pin, device: this.devices.getMetadata() }, { context: new HttpContext().set(SKIP_AUTH, true) });
  }
  login(phoneNumber: string, pin: string): Observable<AuthSession> {
    return this.api.post<AuthSession>('auth/login', { phoneNumber, pin, device: this.devices.getMetadata() }, { context: new HttpContext().set(SKIP_AUTH, true) })
      .pipe(tap(session => this.establishSession(session)));
  }
  logout(): Observable<void> {
    return this.api.post<void>('auth/logout', {}).pipe(tap(() => this.clearSession()));
  }
  requestPinReset(phoneNumber: string): Observable<OtpChallenge> {
    return this.api.post<OtpChallenge>('auth/pin/reset/request', { phoneNumber }, { context: new HttpContext().set(SKIP_AUTH, true) });
  }
  verifyPinResetOtp(challengeId: string, otp: string): Observable<ResetTokenResponse> {
    return this.api.post<ResetTokenResponse>('auth/pin/reset/verify', { challengeId, otp }, { context: new HttpContext().set(SKIP_AUTH, true) });
  }
  completePinReset(resetToken: string, pin: string): Observable<void> {
    return this.api.post<void>('auth/pin/reset/complete', { resetToken, pin }, { context: new HttpContext().set(SKIP_AUTH, true) });
  }
  getDevices(): Observable<RegisteredDevice[]> { return this.api.get<RegisteredDevice[]>('auth/devices'); }
  removeDevice(deviceId: string): Observable<void> { return this.api.delete<void>(`auth/devices/${encodeURIComponent(deviceId)}`); }
  handleUnauthorized(): void { this.clearSession(); }

  private establishSession(session: AuthSession): void {
    this.tokens.set(session.accessToken);
    this.sessionState.set(session);
    this.statusState.set('authenticated');
  }
  private clearSession(): void {
    this.tokens.clear();
    this.sessionState.set(null);
    this.statusState.set('unauthenticated');
  }
}
