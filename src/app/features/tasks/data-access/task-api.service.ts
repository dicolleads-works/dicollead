import { inject, Injectable } from '@angular/core';
import { ApiClientService } from '../../../core/api/api-client.service';
import { CreateTaskRequest, Task } from '../models/task.model';
@Injectable({providedIn:'root'})
export class TaskApiService {
 private readonly api=inject(ApiClientService);
 list(){return this.api.get<Task[]>('tasks');}
 get(id:string){return this.api.get<Task>(`tasks/${id}`);}
 create(request:CreateTaskRequest){return this.api.post<Task>('tasks',request);}
 update(id:string,request:Partial<CreateTaskRequest>){return this.api.put<Task>(`tasks/${id}`,request);}
 delete(id:string){return this.api.delete<void>(`tasks/${id}`);}
}
