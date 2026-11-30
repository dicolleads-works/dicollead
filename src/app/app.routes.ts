import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
export const routes:Routes=[
 {path:'auth',canActivate:[guestGuard],loadChildren:()=>import('./features/authentication/authentication.routes').then(m=>m.AUTHENTICATION_ROUTES)},
 {path:'tasks',canActivate:[authGuard],loadChildren:()=>import('./features/tasks/tasks.routes').then(m=>m.TASK_ROUTES)},
 {path:'',pathMatch:'full',redirectTo:'tasks'}, {path:'**',redirectTo:'tasks'}
];
