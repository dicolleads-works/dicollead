import { computed, inject, Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';
import { ApiClientService } from '../api/api-client.service';
import { AuthSession, OtpChallenge } from './auth.models';
import { TokenService } from './token.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiClientService);
  private readonly tokens = inject(TokenService);
  private readonly sessionState = signal<AuthSession | null>(null);

  readonly session = this.sessionState.asReadonly();
  readonly user = computed(() => this.sessionState()?.user ?? null);
  readonly isAuthenticated = computed(() => !!this.sessionState());

  requestOtp(phoneNumber: string) {
    return this.api.post<OtpChallenge>('auth/otp/request', { phoneNumber });
  }
  verifyOtp(challengeId: string, otp: string) {
    return this.api.post<{ registrationToken: string }>('auth/otp/verify', { challengeId, otp });
  }
  createPin(registrationToken: string, pin: string) {
    return this.api.post<void>('auth/pin', { registrationToken, pin });
  }
  login(phoneNumber: string, pin: string, deviceId: string) {
    return this.api.post<AuthSession>('auth/login', { phoneNumber, pin, deviceId }).pipe(
      tap(session => this.establishSession(session)),
    );
  }
  restoreSession() {
    return this.api.post<AuthSession>('auth/refresh', {}).pipe(
      tap(session => this.establishSession(session)),
    );
  }
  logout() {
    return this.api.post<void>('auth/logout', {}).pipe(tap(() => this.clearSession()));
  }
  clearSession(): void {
    this.tokens.clear();
    this.sessionState.set(null);
  }
  private establishSession(session: AuthSession): void {
    this.tokens.set(session.accessToken);
    this.sessionState.set(session);
  }
}
