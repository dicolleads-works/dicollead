import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { AuthFlowStore } from '../../data-access/auth-flow.store';

@Component({ standalone: true, imports: [ReactiveFormsModule], template: `<main><h1>Verify OTP</h1><form (ngSubmit)="submit()">
<label>OTP<input [formControl]="otp" inputmode="numeric" autocomplete="one-time-code" /></label><button [disabled]="otp.invalid">Verify</button>
@if (error) { <p role="alert">{{ error }}</p> }</form></main>` })
export class OtpVerificationComponent {
  private readonly auth = inject(AuthService); private readonly flow = inject(AuthFlowStore); private readonly router = inject(Router);
  readonly otp = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/^\d{6}$/)] }); error = '';
  submit(): void { if (this.otp.invalid) return; this.auth.verifyOtp(this.flow.challengeId(), this.otp.value).subscribe({
    next: r => { this.flow.registrationToken.set(r.registrationToken); void this.router.navigate(['/auth/create-pin']); },
    error: () => this.error = 'Invalid or expired OTP.',
  }); }
}
