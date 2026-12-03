import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../../core/auth/auth.service';
import { AuthFlowStore } from '../../data-access/auth-flow.store';
import { e164PhoneValidator } from '../../validators/auth.validators';
@Component({standalone:true,imports:[ReactiveFormsModule,RouterLink],template:`<main class="auth-page"><form class="auth-card" (ngSubmit)="submit()"><h1>Create account</h1><p>Enter your phone number in international format.</p><label>Phone number<input [formControl]="phone" autocomplete="tel" placeholder="+919876543210" /></label>@if(phone.touched&&phone.invalid){<p class="field-error">Enter a valid phone number including country code.</p>}<button [disabled]="phone.invalid||submitting">{{submitting?'Sending…':'Send OTP'}}</button><a routerLink="/auth/login">Already registered? Sign in</a></form></main>`})
export class PhoneRegistrationComponent{private readonly auth=inject(AuthService);private readonly flow=inject(AuthFlowStore);private readonly router=inject(Router);readonly phone=new FormControl('',{nonNullable:true,validators:[Validators.required,e164PhoneValidator]});submitting=false;submit():void{this.phone.markAsTouched();if(this.phone.invalid)return;this.submitting=true;this.auth.requestOtp(this.phone.value).pipe(finalize(()=>this.submitting=false)).subscribe(r=>{this.flow.phoneNumber.set(this.phone.value);this.flow.challenge.set(r);void this.router.navigate(['/auth/verify-otp']);});}}
