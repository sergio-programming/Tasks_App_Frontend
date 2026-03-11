import { Component, inject, OnInit, signal } from '@angular/core';
import { Task } from '../task.model';
import { TaskServices } from '../../../core/services/task-services';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-tasks-list',
  imports: [],
  templateUrl: './tasks-list.html',
  styleUrl: './tasks-list.css',
})
export class TasksList implements OnInit {

  tasks: Task[] = [];

  private readonly taskServices = inject(TaskServices);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly notificationMessage = signal('');
  readonly isLoading = signal(true);

  ngOnInit(): void {
      this.loadTasks();
  }

  async loadTasks(): Promise<void> {
    this.isLoading.set(true);
    this.notificationMessage.set('');
    try {
      const data = await this.taskServices.getTasks();
      this.tasks = data ?? [];
      if (this.tasks.length === 0) {
        this.notificationMessage.set('No hay tareas registradas actualmente')
      }
    } catch (error: any) {
      console.error('Error crítico al cargar las tareas: ', error);
      this.notificationMessage.set(error.error?.message || 'Error de conexión al servidor');
    } finally {
      this.isLoading.set(false);
    }
  }

  async onDeleteTask(_id: string): Promise<void> {
    if (confirm('¿Estas seguro de eliminar esta tarea?')) {
      this.isLoading.set(true);
      try {
        const response = await this.taskServices.deleteTask(_id);
        this.notificationMessage.set(response.message);
        await this.loadTasks();
      } catch (error: any) {
        console.error('Error al eliminar la tarea: ', error);
        this.notificationMessage.set(error.error?.message || 'Error al cargar los tareas');        
      } finally {
        this.isLoading.set(false);
      }
    }
  }


  onRedirectCreateTaskForm(): void {
    this.taskServices.setTaskToEdit(null);
    this.router.navigate(['./crear'], { relativeTo: this.route });
  }

  onRedirectUpdateTaskForm(task: Task): void {
    this.taskServices.setTaskToEdit(task);
    this.router.navigate(['./editar', task._id], { relativeTo: this.route });
  }

  formatDateOnly(dateValue?: string | null): string {
    if (!dateValue) return 'N/A';
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return 'N/A';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  getStatusBadgeClass(status: Task['status']): string {
    const baseClass = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold capitalize';
    switch (status) {
      case 'completed':
        return `${baseClass} bg-green-500/20 text-green-300`;
      case 'in-progress':
        return `${baseClass} bg-yellow-500/20 text-yellow-300`;
      case 'pending':
      default:
        return `${baseClass} bg-red-500/20 text-red-300`;
    }
  }

}
