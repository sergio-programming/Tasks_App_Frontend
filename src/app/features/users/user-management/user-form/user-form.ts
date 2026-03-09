import { Component, inject, signal, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { UserServices } from '../../../../core/services/user-services';
import { User, UserCreate, UserUpdate } from '../../user.model';
import { AuthServices } from '../../../../core/services/auth-services';

@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {

  private readonly userServices = inject(UserServices);
  private readonly authServices = inject(AuthServices);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  userToEdit = signal<User | null>(null);
  isLoading = signal(false);
  message = signal({ text: '', type: '' });

  readonly roleOptions = [
    { value: 'admin', label: 'Administrador' },
    { value: 'user', label: 'Usuario Estándar' }
  ];

  readonly userForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['', [Validators.required]]
  });

  async ngOnInit(): Promise<void> {
    let data = this.userServices.getUsertoEdit();

    const id = this.route.snapshot.paramMap.get('id');

    if (!data && id) {
      try {
        this.isLoading.set(true);
        data = await this.userServices.getUser(id);
      } catch (error) {
        this.message.set({ text: 'No se encontro el usuario', type: 'error' });
        return;
      } finally {
        this.isLoading.set(false);
      }
    }

    if (data) {
      this.userToEdit.set(data);
      this.userForm.get('password')?.clearValidators();
      this.userForm.get('password')?.updateValueAndValidity();
      
      this.userForm.patchValue({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        role: data.role
      });
    }
  }

  async onSubmit(): Promise<void> {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    try {
      if (this.userToEdit()) {
        // Lógica de Actualización
        const updateData = this.userForm.value as UserUpdate;
        const res = await this.userServices.updateUser(this.userToEdit()!._id, updateData);
        this.message.set({ text: res.message, type: 'success' });
      } else {
        // Lógica de Creación
        const createData = this.userForm.value as UserCreate;
        const res = await this.userServices.createUser(createData);
        this.message.set({ text: res.message, type: 'success' });
      }
      setTimeout(() => this.router.navigate(['/admin/user-management']), 2000);
    } catch (error: any) {
      this.message.set({ 
        text: error.error?.message || 'Ocurrió un error inesperado', 
        type: 'error' 
      });
    } finally {
      this.isLoading.set(false);
    }
  }

  onCancel() {
    this.router.navigate(['/admin/user-management']);
  }

}
