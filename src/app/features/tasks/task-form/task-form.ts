import { Component, inject, signal, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TaskServices } from '../../../core/services/task-services';
import { Task, TaskCreate, TaskUpdate } from '../task.model';
import { AuthServices } from '../../../core/services/auth-services';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',  
})
export class TaskForm implements OnInit {

  private readonly taskServices = inject(TaskServices);
  private readonly authServices = inject(AuthServices)
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute)

  taskToEdit = signal<Task | null>(null);
  isLoading = signal(false);
  message = signal({ text: '', type: '' });

  readonly StatusOptions = [
    { value: 'pending', label: 'Pendiente' },
    { value: 'in-progress', label: 'En Progreso' },
    { value: 'completed', label: 'Completado' }
  ];

  readonly PriorityOptions = [
    { value: 'low', label: 'Baja' },
    { value: 'medium', label: 'Media' },
    { value: 'high', label: 'Alta' }
  ]

  readonly taskForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(6)]],
    description: ['', [Validators.required, Validators.minLength(12)]],
    priority: ['', [Validators.required, Validators.pattern(/^(low|medium|high)$/)]],
    status: ['', [Validators.pattern(/^(pending|in-progress|completed)$/)]],
    completedAt: ['']
  });

  async ngOnInit(): Promise<void> {
      let data = this.taskServices.getTaskToEdit();

      const id = this.route.snapshot.paramMap.get('id');

      if (!data && id) {
          try {
              this.isLoading.set(true);
              data = await this.taskServices.getTask(id); // Tu método que hace el GET by ID
          } catch (error) {
              this.message.set({ text: 'No se encontró la tarea', type: 'error' });
              return;
          } finally {
              this.isLoading.set(false);
          }
      }

      if (data) {
        this.taskToEdit.set(data);
        const statusControl = this.taskForm.get('status');
        statusControl?.setValidators([Validators.required]);
        this.taskForm.patchValue({
          title: data.title,
          description: data.description,
          status: data.status,
          priority: data.priority,
          completedAt: data.completedAt ? data.completedAt.toString() : ''
        });
        statusControl?.updateValueAndValidity();
      } 
  }

  async onSubmit(): Promise<void> {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.message.set({ text: '', type: '' })

    try {
      if (this.taskToEdit()) {
        const formValue = this.taskForm.getRawValue();
        const { completedAt, ...updatedData } = formValue;
        const res = await this.taskServices.updateTask(this.taskToEdit()!._id, updatedData as TaskUpdate);
        this.message.set({ text: res.message, type: 'success' });
      } else {
        const createdData = this.taskForm.value as TaskCreate;
        const res = await this.taskServices.createTask(createdData);
        this.message.set({ text: res.message, type: 'success' })
      }
      const role = this.authServices.getCurrentUser()?.role;
      const basePath = role === 'admin' ? '/admin/tasks' : '/user/tasks';
      setTimeout(() => this.router.navigate([basePath]), 2000);

    } catch (error: any) {
      console.error('Ocurrio un error inesperado: ', error);
      this.message.set({
        text: error.error?.message || 'Ocurrio un erroer inesperado',
        type: 'error'
      })
    } finally {
      this.isLoading.set(false);
    }

  }

  onCancel(): void {
    const role = this.authServices.getCurrentUser()?.role;
    // Si es admin va a /admin/tasks, si no a /user/tasks
    const basePath = role === 'admin' ? '/admin/tasks' : '/user/tasks';
    this.router.navigate([basePath]);
  }


}
