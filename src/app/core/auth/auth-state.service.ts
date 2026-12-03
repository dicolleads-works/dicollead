import { computed, inject, Injectable, signal } from "@angular/core";

import { AuthSession, AuthenticationStatus } from "./auth.models";
import { TokenService } from "./token.service";

@Injectable({
  providedIn: "root",
})
export class AuthStateService {
  private readonly tokens = inject(TokenService);

  private readonly statusState = signal<AuthenticationStatus>("initializing");

  private readonly sessionState = signal<AuthSession | null>(null);

  readonly status = this.statusState.asReadonly();
  readonly session = this.sessionState.asReadonly();

  readonly user = computed(() => this.sessionState()?.user ?? null);

  readonly isAuthenticated = computed(
    () => this.statusState() === "authenticated",
  );

  establish(session: AuthSession): boolean {
    const expiresAt = Date.parse(session.accessTokenExpiresAt);

    if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
      this.clear();
      return false;
    }

    this.tokens.set(session.accessToken);
    this.sessionState.set(session);
    this.statusState.set("authenticated");

    return true;
  }

  clear(): void {
    this.tokens.clear();
    this.sessionState.set(null);
    this.statusState.set("unauthenticated");
  }
}
