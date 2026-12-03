import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TokenService {
  private readonly tokenState = signal<string | null>(null);
  readonly token = this.tokenState.asReadonly();
  set(token: string): void { this.tokenState.set(token); }
  get(): string | null { return this.tokenState(); }
  clear(): void { this.tokenState.set(null); }
}
