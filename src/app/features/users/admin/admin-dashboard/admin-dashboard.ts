import { Component, inject, signal, OnInit, computed } from '@angular/core';
import { TaskServices } from '../../../../core/services/task-services';
import { Task } from '../../../tasks/task.model';

@Component({
  selector: 'app-admin-dashboard',
  imports: [],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit { 
  
  private readonly taskServices = inject(TaskServices);

  readonly completedTasks = signal<Task[] | []>([]);
  readonly pendingTasks = signal<Task[] | []>([]);
  readonly inProgressTasks = signal<Task[] | []>([]);

  readonly totalTasks = computed(() => 
  this.completedTasks().length + this.pendingTasks().length + this.inProgressTasks().length
);

  ngOnInit(): void {
    this.loadCompletedTasks();
    this.loadPendingTasks();
    this.loadInProgressTasks();
  }

  async loadCompletedTasks(): Promise<void> {
    try {
      const data = await this.taskServices.getTaskByStatus('completed');
      this.completedTasks.set(data ?? []);
    } catch (error) {
      this.completedTasks.set([]);
      console.error('Error crítico al cargar las tareas: ', error);
    }
  }

  async loadPendingTasks(): Promise<void> {
    try {
      const data = await this.taskServices.getTaskByStatus('pending');
      this.pendingTasks.set(data ?? []);
    } catch (error) {
      this.pendingTasks.set([]);
      console.error('Error crítico al cargar las tareas: ', error);
    }
  }

  async loadInProgressTasks(): Promise<void> {
    try {
      const data = await this.taskServices.getTaskByStatus('in-progress');
      this.inProgressTasks.set(data ?? []);
    } catch (error) {
      this.inProgressTasks.set([]);
      console.error('Error crítico al cargar las tareas: ', error);
    }
  }

}