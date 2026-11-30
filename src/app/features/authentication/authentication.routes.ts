import { Routes } from '@angular/router';
import { AuthFlowStore } from './data-access/auth-flow.store';

export const AUTHENTICATION_ROUTES: Routes = [
 { path:'', providers:[AuthFlowStore], children:[
  { path:'register', loadComponent:()=>import('./pages/phone-registration/phone-registration.component').then(m=>m.PhoneRegistrationComponent) },
  { path:'verify-otp', loadComponent:()=>import('./pages/otp-verification/otp-verification.component').then(m=>m.OtpVerificationComponent) },
  { path:'create-pin', loadComponent:()=>import('./pages/create-pin/create-pin.component').then(m=>m.CreatePinComponent) },
  { path:'login', loadComponent:()=>import('./pages/pin-login/pin-login.component').then(m=>m.PinLoginComponent) },
  { path:'', pathMatch:'full', redirectTo:'login' },
 ]},
];
