import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task, TaskCreate, TaskResponse, TaskUpdate } from '../../features/tasks/task.model';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskServices {

  private apiUrl = 'http://localhost:3000/api/tasks';
  private readonly http = inject(HttpClient);

  private selectedTask = signal<Task | null>(null);

  async getTasks(): Promise<Task[]> {
    return await firstValueFrom(
      this.http.get<Task[]>(`${this.apiUrl}`)
    );
  }

  async getTask(_id: string): Promise<Task> {
    return await firstValueFrom(
      this.http.get<Task>(`${this.apiUrl}/${_id}`)
    );
  }

  async getTaskByStatus(status: string): Promise<Task[]> {
    return await firstValueFrom(
      this.http.get<Task[]>(`${this.apiUrl}/status/${status}`)
    );
  }

  async createTask(data: TaskCreate): Promise<TaskResponse> {
    return await firstValueFrom(
      this.http.post<TaskResponse>(`${this.apiUrl}`, data)
    );
  }

  async updateTask(_id: string, data: TaskUpdate): Promise<TaskResponse> {
    return await firstValueFrom(
      this.http.put<TaskResponse>(`${this.apiUrl}/${_id}`, data)
    );
  }

  async deleteTask(_id: string): Promise<TaskResponse> {
    return await firstValueFrom(
      this.http.delete<TaskResponse>(`${this.apiUrl}/${_id}`)
    );
  }

  setTaskToEdit(task: Task | null) {
    this.selectedTask.set(task);
  }

  getTaskToEdit() {
    return this.selectedTask();
  }
  
}
