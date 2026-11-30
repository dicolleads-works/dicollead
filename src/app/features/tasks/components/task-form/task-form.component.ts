import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateTaskRequest, TaskPriority } from '../../models/task.model';
@Component({selector:'app-task-form',standalone:true,imports:[ReactiveFormsModule],template:`<form [formGroup]="form" (ngSubmit)="save()">
<label>Title<input formControlName="title" /></label><label>Description<textarea formControlName="description"></textarea></label>
<label>Priority<select formControlName="priority"><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option></select></label>
<label>Due date<input type="datetime-local" formControlName="dueAt" /></label><button [disabled]="form.invalid">Add task</button></form>`})
export class TaskFormComponent {
 @Output() readonly submitted=new EventEmitter<CreateTaskRequest>();
 readonly form=new FormGroup({title:new FormControl('',{nonNullable:true,validators:[Validators.required,Validators.maxLength(160)]}),description:new FormControl('',{nonNullable:true}),priority:new FormControl<TaskPriority>('medium',{nonNullable:true}),dueAt:new FormControl('',{nonNullable:true})});
 save():void{if(this.form.invalid)return;const v=this.form.getRawValue();this.submitted.emit({...v,dueAt:v.dueAt||undefined,tags:[]});}
 reset():void{this.form.reset({title:'',description:'',priority:'medium',dueAt:''});}
}
