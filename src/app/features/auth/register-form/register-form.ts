import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from "@angular/forms";
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthServices } from '../../../core/services/auth-services';
import { UserRegister } from '../../users/user.model';

@Component({
  selector: 'app-register-form',
  imports: [ReactiveFormsModule],
  templateUrl: './register-form.html',
  styleUrl: './register-form.css',
})
export class RegisterForm {

  private readonly authServices = inject(AuthServices);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  readonly invalidFormMessage = signal('');
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  readonly registerForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  async onSubmit(): Promise<void> {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.invalidFormMessage.set('Debe diligenciar los campos correctamente');
      return;
    }

    const data = this.registerForm.value as UserRegister;

    try {
      const response = await this.authServices.signup(data);
      this.invalidFormMessage.set('');
      this.errorMessage.set('');
      this.successMessage.set(response.message);
      this.registerForm.reset();

      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 3000);

    } catch (error: any) {
      console.error('Error al registrar el usuario: ', error);
      this.successMessage.set('');
      this.errorMessage.set(error.error?.message || 'Error en el registro');      
    }

  }
  
}
