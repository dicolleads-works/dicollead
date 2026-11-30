import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { AuthFlowStore } from '../../data-access/auth-flow.store';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `<main><h1>Register</h1><form (ngSubmit)="submit()">
    <label>Phone number<input [formControl]="phone" autocomplete="tel" /></label>
    <button [disabled]="phone.invalid || submitting">Send OTP</button>
    @if (error) { <p role="alert">{{ error }}</p> }
  </form></main>`,
})
export class PhoneRegistrationComponent {
  private readonly auth = inject(AuthService); private readonly flow = inject(AuthFlowStore); private readonly router = inject(Router);
  readonly phone = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/^\+?[1-9]\d{7,14}$/)] });
  submitting = false; error = '';
  submit(): void {
    if (this.phone.invalid) return;
    this.submitting = true; this.error = '';
    this.auth.requestOtp(this.phone.value).subscribe({
      next: r => { this.flow.phoneNumber.set(this.phone.value); this.flow.challengeId.set(r.challengeId); void this.router.navigate(['/auth/verify-otp']); },
      error: () => { this.error = 'Unable to send OTP.'; this.submitting = false; },
    });
  }
}
