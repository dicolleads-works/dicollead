import { Injectable, signal } from '@angular/core';

@Injectable()
export class AuthFlowStore {
  readonly phoneNumber = signal('');
  readonly challengeId = signal('');
  readonly registrationToken = signal('');
}
