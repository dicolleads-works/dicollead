export type TaskStatus = 'draft'|'planned'|'in-progress'|'paused'|'completed'|'cancelled';
export type TaskPriority = 'low'|'medium'|'high'|'urgent';
export interface Task { id:string; title:string; description?:string; status:TaskStatus; priority:TaskPriority; dueAt?:string; categoryId?:string; tags:string[]; createdAt:string; updatedAt:string; }
export interface CreateTaskRequest { title:string; description?:string; priority:TaskPriority; dueAt?:string; categoryId?:string; tags:string[]; }
