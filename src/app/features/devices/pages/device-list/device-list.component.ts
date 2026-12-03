import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { AuthService } from '../../../../core/auth/auth.service';
import { RegisteredDevice } from '../../../../core/auth/auth.models';
import { ConfirmationDialogComponent } from '../../../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { ErrorStateComponent } from '../../../../shared/components/error-state/error-state.component';
@Component({standalone:true,imports:[DatePipe,ConfirmationDialogComponent,EmptyStateComponent,ErrorStateComponent],template:`<main><h1>Registered devices</h1>@if(loading()){<p role="status">Loading devices…</p>}@else if(error()){<app-error-state [message]="error()" (retry)="load()"/>}@else if(!devices().length){<app-empty-state title="No registered devices" message="No devices are currently registered."/>}@else{@for(device of devices();track device.id){<article><h2>{{device.name}} @if(device.current){<small>(current)</small>}</h2><p>{{device.platform}} · Last used {{device.lastUsedAt|date:'medium'}}</p>@if(!device.current){<button class="button-danger" [disabled]="removingId()===device.id" (click)="selected.set(device)">{{removingId()===device.id?'Removing…':'Remove device'}}</button>}</article>}}<app-confirmation-dialog [open]="!!selected()" title="Remove registered device?" [message]="confirmationMessage()" (confirmed)="confirmRemoval()" (cancelled)="selected.set(null)"/></main>`})
export class DeviceListComponent implements OnInit {
  private readonly auth=inject(AuthService); readonly devices=signal<RegisteredDevice[]>([]); readonly loading=signal(true); readonly error=signal(''); readonly selected=signal<RegisteredDevice|null>(null); readonly removingId=signal<string|null>(null);
  ngOnInit():void{this.load();}
  load():void{this.loading.set(true);this.error.set('');this.auth.getDevices().pipe(finalize(()=>this.loading.set(false))).subscribe({next:v=>this.devices.set(v),error:()=>this.error.set('Unable to load registered devices.')});}
  confirmationMessage():string{return this.selected()?`Removing ${this.selected()!.name} will revoke its active sessions.`:'';}
  confirmRemoval():void{const device=this.selected();if(!device||device.current)return;this.removingId.set(device.id);this.auth.removeDevice(device.id).pipe(finalize(()=>this.removingId.set(null))).subscribe({next:()=>{this.devices.update(items=>items.filter(x=>x.id!==device.id));this.selected.set(null);},error:()=>this.error.set('Unable to remove the selected device.')});}
}
