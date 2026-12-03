import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';
@Component({selector:'app-top-navigation',standalone:true,imports:[RouterLink],template:`<header class="top-nav"><a class="brand" routerLink="/tasks">Dicol Lead</a><span>Personal and professional work manager</span><nav class="top-nav-actions" aria-label="Account navigation"><a routerLink="/settings/devices">Devices</a><button type="button" class="button-secondary" [disabled]="loggingOut" (click)="logout()">{{loggingOut?'Signing out…':'Sign out'}}</button></nav></header>`})
export class TopNavigationComponent {
  private readonly auth=inject(AuthService); private readonly router=inject(Router); loggingOut=false;
  logout():void{this.loggingOut=true;this.auth.logout().pipe(finalize(()=>this.loggingOut=false)).subscribe({next:()=>void this.router.navigate(['/auth/login']),error:()=>void this.router.navigate(['/auth/login'])});}
}
