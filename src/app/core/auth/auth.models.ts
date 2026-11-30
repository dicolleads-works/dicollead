export interface AuthUser {
  id: string;
  phoneNumber: string;
  displayName?: string;
}
export interface AuthSession {
  user: AuthUser;
  accessToken: string;
  expiresAt: string;
}
export interface OtpChallenge { challengeId: string; expiresAt: string; }
