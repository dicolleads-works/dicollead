import { Routes } from '@angular/router';
import { TaskStore } from './data-access/task.store';
export const TASK_ROUTES:Routes=[{path:'',providers:[TaskStore],children:[{path:'',loadComponent:()=>import('./pages/task-list/task-list.component').then(m=>m.TaskListComponent)},{path:':id',loadComponent:()=>import('./pages/task-details/task-details.component').then(m=>m.TaskDetailsComponent)}]}];
