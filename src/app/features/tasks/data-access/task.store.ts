import { computed, inject, Injectable, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { TaskApiService } from './task-api.service';
import { CreateTaskRequest, Task } from '../models/task.model';
@Injectable()
export class TaskStore {
 private readonly api=inject(TaskApiService); private readonly state=signal<Task[]>([]); readonly tasks=this.state.asReadonly(); readonly loading=signal(false); readonly error=signal('');
 readonly openTasks=computed(()=>this.state().filter(t=>t.status!=='completed'&&t.status!=='cancelled'));
 load():void{this.loading.set(true);this.error.set('');this.api.list().pipe(finalize(()=>this.loading.set(false))).subscribe({next:v=>this.state.set(v),error:()=>this.error.set('Unable to load tasks.')});}
 create(request:CreateTaskRequest,done?:()=>void):void{this.api.create(request).subscribe({next:t=>{this.state.update(v=>[t,...v]);done?.();},error:()=>this.error.set('Unable to create task.')});}
 remove(id:string):void{this.api.delete(id).subscribe({next:()=>this.state.update(v=>v.filter(t=>t.id!==id)),error:()=>this.error.set('Unable to delete task.')});}
}
