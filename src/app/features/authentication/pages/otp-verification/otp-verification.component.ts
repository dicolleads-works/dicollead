import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize, interval } from 'rxjs';
import { AuthService } from '../../../../core/auth/auth.service';
import { AuthFlowStore } from '../../data-access/auth-flow.store';

@Component({standalone:true,imports:[ReactiveFormsModule],template:`<main class="auth-page"><form class="auth-card" (ngSubmit)="submit()"><h1>Verify OTP</h1><p>Code sent to {{flow.challenge()?.maskedPhoneNumber||flow.phoneNumber()}}</p><label>Six-digit OTP<input [formControl]="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" /></label>@if(expirySeconds()===0){<p class="field-error" role="alert">This OTP has expired. Request a new code.</p>}@else{<p>Expires in {{expirySeconds()}} seconds</p>}<button [disabled]="otp.invalid||submitting||expirySeconds()===0">Verify</button><button type="button" class="button-secondary" [disabled]="resendSeconds()>0||submitting" (click)="resend()">{{resendSeconds()>0?'Resend in '+resendSeconds()+'s':'Resend OTP'}}</button></form></main>`})
export class OtpVerificationComponent {
  readonly flow=inject(AuthFlowStore); private readonly auth=inject(AuthService); private readonly router=inject(Router); private readonly destroy=inject(DestroyRef);
  readonly now=signal(Date.now()); readonly otp=new FormControl('',{nonNullable:true,validators:[Validators.required,Validators.pattern(/^\d{6}$/)]});
  readonly expirySeconds=computed(()=>this.seconds(this.flow.challenge()?.expiresAt)); readonly resendSeconds=computed(()=>this.seconds(this.flow.challenge()?.resendAvailableAt)); submitting=false;
  constructor(){if(!this.flow.challenge()){void this.router.navigate(['/auth/register']);return;}interval(1000).pipe(takeUntilDestroyed(this.destroy)).subscribe(()=>this.now.set(Date.now()));}
  submit():void{const challenge=this.flow.challenge();if(this.otp.invalid||!challenge||this.expirySeconds()===0)return;this.submitting=true;this.auth.verifyOtp(challenge.challengeId,this.otp.value).pipe(finalize(()=>this.submitting=false)).subscribe(r=>{this.flow.registrationToken.set(r.registrationToken);void this.router.navigate(['/auth/create-pin']);});}
  resend():void{const challenge=this.flow.challenge();if(!challenge||this.resendSeconds()>0)return;this.submitting=true;this.auth.resendOtp(challenge.challengeId).pipe(finalize(()=>this.submitting=false)).subscribe(r=>{this.flow.challenge.set(r);this.otp.reset();});}
  private seconds(value?:string):number{return value?Math.max(0,Math.ceil((new Date(value).getTime()-this.now())/1000)):0;}
}
