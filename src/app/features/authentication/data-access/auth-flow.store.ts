import { Injectable, signal } from '@angular/core';
import { OtpChallenge } from '../../../core/auth/auth.models';
@Injectable()
export class AuthFlowStore {
  readonly phoneNumber = signal('');
  readonly challenge = signal<OtpChallenge | null>(null);
  readonly registrationToken = signal('');
  readonly resetToken = signal('');
  clear(): void { this.phoneNumber.set(''); this.challenge.set(null); this.registrationToken.set(''); this.resetToken.set(''); }
}
