export type AuthenticationStatus = 'initializing' | 'authenticated' | 'unauthenticated';

export interface AuthUser {
  id: string;
  phoneNumber: string;
  displayName?: string;
}

export interface AuthSession {
  user: AuthUser;
  accessToken: string;
  accessTokenExpiresAt: string;
}

export interface OtpChallenge {
  challengeId: string;
  expiresAt: string;
  resendAvailableAt: string;
  maskedPhoneNumber: string;
  attemptsRemaining?: number;
}

export interface RegistrationTokenResponse { registrationToken: string; }
export interface ResetTokenResponse { resetToken: string; }

export interface RegisteredDevice {
  id: string;
  name: string;
  platform: string;
  browser?: string;
  registeredAt: string;
  lastUsedAt?: string;
  current: boolean;
}

export interface DeviceMetadata {
  name: string;
  platform: string;
  browser: string;
}
