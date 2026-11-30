import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { AuthFlowStore } from '../../data-access/auth-flow.store';

@Component({ standalone: true, imports: [ReactiveFormsModule], template: `<main><h1>Create PIN</h1><form [formGroup]="form" (ngSubmit)="submit()">
<label>PIN<input type="password" inputmode="numeric" formControlName="pin" /></label>
<label>Confirm PIN<input type="password" inputmode="numeric" formControlName="confirmPin" /></label>
<button [disabled]="form.invalid">Create PIN</button>@if(error){<p role="alert">{{error}}</p>}</form></main>` })
export class CreatePinComponent {
 private readonly auth=inject(AuthService); private readonly flow=inject(AuthFlowStore); private readonly router=inject(Router); error='';
 readonly form=new FormGroup({ pin:new FormControl('',{nonNullable:true,validators:[Validators.required,Validators.pattern(/^\d{6}$/)]}), confirmPin:new FormControl('',{nonNullable:true,validators:[Validators.required]}) });
 submit():void { const {pin,confirmPin}=this.form.getRawValue(); if(this.form.invalid||pin!==confirmPin){this.error='PIN values must match.';return;} this.auth.createPin(this.flow.registrationToken(),pin).subscribe({next:()=>void this.router.navigate(['/auth/login']),error:()=>this.error='Unable to create PIN.'}); }
}
