import { HttpContext } from "@angular/common/http";
import { computed, inject, Injectable } from "@angular/core";
import { catchError, firstValueFrom, Observable, tap, throwError } from "rxjs";
import { ApiClientService } from "../api/api-client.service";
import {
  SKIP_AUTH,
  SKIP_ERROR_NOTIFICATION,
  SKIP_UNAUTHORIZED_REDIRECT,
  WITH_CREDENTIALS,
} from "../interceptors/auth-context";
import { AuthStateService } from "./auth-state.service";
import {
  AuthSession,
  OtpChallenge,
  RegisteredDevice,
  RegistrationTokenResponse,
  ResetTokenResponse,
} from "./auth.models";
import { DeviceService } from "./device.service";

@Injectable({ providedIn: "root" })
export class AuthService {
  private readonly api = inject(ApiClientService);
  private readonly devices = inject(DeviceService);
  private readonly state = inject(AuthStateService);

  readonly status = this.state.status;
  readonly session = this.state.session;
  readonly user = this.state.user;
  readonly isAuthenticated = this.state.isAuthenticated;
  readonly accessTokenExpiresAt = computed(
    () => this.state.session()?.accessTokenExpiresAt ?? null,
  );

  async initialize(): Promise<void> {
    const context = this.publicCookieContext()
      .set(SKIP_ERROR_NOTIFICATION, true)
      .set(SKIP_UNAUTHORIZED_REDIRECT, true);
    try {
      const session = await firstValueFrom(
        this.api.post<AuthSession>("auth/refresh", {}, { context }),
      );
      this.state.establish(session);
    } catch {
      this.state.clear();
    }
  }

  requestOtp(phoneNumber: string): Observable<OtpChallenge> {
    return this.api.post<OtpChallenge>(
      "auth/otp/request",
      { phoneNumber },
      { context: this.publicContext() },
    );
  }
  verifyOtp(
    challengeId: string,
    otp: string,
  ): Observable<RegistrationTokenResponse> {
    return this.api.post<RegistrationTokenResponse>(
      "auth/otp/verify",
      { challengeId, otp },
      { context: this.publicContext() },
    );
  }
  resendOtp(challengeId: string): Observable<OtpChallenge> {
    return this.api.post<OtpChallenge>(
      "auth/otp/resend",
      { challengeId },
      { context: this.publicContext() },
    );
  }
  createPin(registrationToken: string, pin: string): Observable<void> {
    return this.api.post<void>(
      "auth/pin",
      { registrationToken, pin, device: this.devices.getMetadata() },
      { context: this.publicCookieContext() },
    );
  }
  login(phoneNumber: string, pin: string): Observable<AuthSession> {
    return this.api
      .post<AuthSession>(
        "auth/login",
        { phoneNumber, pin, device: this.devices.getMetadata() },
        { context: this.publicCookieContext() },
      )
      .pipe(tap((session) => this.state.establish(session)));
  }
  logout(): Observable<void> {
    const context = new HttpContext()
      .set(WITH_CREDENTIALS, true)
      .set(SKIP_UNAUTHORIZED_REDIRECT, true)
      .set(SKIP_ERROR_NOTIFICATION, true);

    return this.api.post<void>("auth/logout", {}, { context }).pipe(
      tap(() => {
        this.state.clear();
      }),
      catchError((error: unknown) => {
        this.state.clear();

        return throwError(() => error);
      }),
    );
  }
  requestPinReset(phoneNumber: string): Observable<OtpChallenge> {
    return this.api.post<OtpChallenge>(
      "auth/pin/reset/request",
      { phoneNumber },
      { context: this.publicContext() },
    );
  }
  resendPinResetOtp(challengeId: string): Observable<OtpChallenge> {
    return this.api.post<OtpChallenge>(
      "auth/pin/reset/resend",
      { challengeId },
      { context: this.publicContext() },
    );
  }
  verifyPinResetOtp(
    challengeId: string,
    otp: string,
  ): Observable<ResetTokenResponse> {
    return this.api.post<ResetTokenResponse>(
      "auth/pin/reset/verify",
      { challengeId, otp },
      { context: this.publicContext() },
    );
  }
  completePinReset(resetToken: string, pin: string): Observable<void> {
    return this.api.post<void>(
      "auth/pin/reset/complete",
      { resetToken, pin },
      { context: this.publicContext() },
    );
  }
  getDevices(): Observable<RegisteredDevice[]> {
    return this.api.get<RegisteredDevice[]>("auth/devices");
  }
  removeDevice(deviceId: string): Observable<void> {
    return this.api.delete<void>(
      `auth/devices/${encodeURIComponent(deviceId)}`,
    );
  }
  handleUnauthorized(): void {
    this.state.clear();
  }

  private publicContext(): HttpContext {
    return new HttpContext().set(SKIP_AUTH, true);
  }
  private publicCookieContext(): HttpContext {
    return this.publicContext().set(WITH_CREDENTIALS, true);
  }
}
