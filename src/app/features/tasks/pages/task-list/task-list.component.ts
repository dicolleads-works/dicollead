import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { TaskStore } from '../../data-access/task.store';
import { TaskFormComponent } from '../../components/task-form/task-form.component';
import { TaskCardComponent } from '../../components/task-card/task-card.component';
import { CreateTaskRequest } from '../../models/task.model';
@Component({standalone:true,imports:[TaskFormComponent,TaskCardComponent],template:`<main><h1>Dicol Lead Tasks</h1><app-task-form #form (submitted)="create($event)" />
@if(store.loading()){<p>Loading...</p>} @else if(store.error()){<p role="alert">{{store.error()}}</p>} @else if(!store.tasks().length){<p>No tasks yet.</p>} @else {<section>@for(task of store.tasks();track task.id){<app-task-card [task]="task" (deleted)="store.remove($event)" />}</section>}</main>`})
export class TaskListComponent implements OnInit { readonly store=inject(TaskStore); @ViewChild('form') form?:TaskFormComponent; ngOnInit():void{this.store.load();} create(request:CreateTaskRequest):void{this.store.create(request,()=>this.form?.reset());} }
