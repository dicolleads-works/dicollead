import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';

@Component({ standalone:true, imports:[ReactiveFormsModule], template:`<main><h1>Sign in</h1><form [formGroup]="form" (ngSubmit)="submit()">
<label>Phone<input formControlName="phoneNumber" autocomplete="tel" /></label><label>PIN<input type="password" inputmode="numeric" formControlName="pin" /></label>
<button [disabled]="form.invalid">Sign in</button>@if(error){<p role="alert">{{error}}</p>}</form></main>` })
export class PinLoginComponent {
 private readonly auth=inject(AuthService); private readonly router=inject(Router); error='';
 readonly form=new FormGroup({phoneNumber:new FormControl('',{nonNullable:true,validators:[Validators.required]}),pin:new FormControl('',{nonNullable:true,validators:[Validators.required,Validators.pattern(/^\d{6}$/)]})});
 submit():void{if(this.form.invalid)return;const v=this.form.getRawValue();const deviceId=crypto.randomUUID();this.auth.login(v.phoneNumber,v.pin,deviceId).subscribe({next:()=>void this.router.navigate(['/tasks']),error:()=>this.error='Invalid phone number or PIN.'});}
}
