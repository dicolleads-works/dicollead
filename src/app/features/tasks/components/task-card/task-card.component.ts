import { Component, EventEmitter, input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Task } from '../../models/task.model';
@Component({selector:'app-task-card',standalone:true,imports:[DatePipe],template:`<article><h2>{{task().title}}</h2><p>{{task().description}}</p><small>{{task().priority}} · {{task().status}} @if(task().dueAt){ · {{task().dueAt|date:'medium'}}}</small><button (click)="deleted.emit(task().id)">Delete</button></article>`})
export class TaskCardComponent { readonly task=input.required<Task>(); @Output() readonly deleted=new EventEmitter<string>(); }
