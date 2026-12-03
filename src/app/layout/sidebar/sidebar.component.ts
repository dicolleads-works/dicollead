import { Component } from '@angular/core';import { RouterLink,RouterLinkActive } from '@angular/router';
@Component({selector:'app-sidebar',standalone:true,imports:[RouterLink,RouterLinkActive],template:`<nav class="sidebar" aria-label="Primary navigation"><a routerLink="/tasks" routerLinkActive="active">Tasks</a><a routerLink="/dashboard" routerLinkActive="active">Dashboard</a><a routerLink="/settings/devices" routerLinkActive="active">Devices</a></nav>`})
export class SidebarComponent {}
