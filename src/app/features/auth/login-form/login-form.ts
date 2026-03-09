import { Component, inject, signal } from '@angular/core';
import { AuthServices } from '../../../core/services/auth-services';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { LoginPaylaod } from '../auth.model';

@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule],
  templateUrl: './login-form.html',
  styleUrl: './login-form.css',
})
export class LoginForm {

  private readonly fb = inject(FormBuilder);
  private readonly authServices = inject(AuthServices);
  private readonly router = inject(Router)

  readonly errorMessage = signal('');
  readonly invalidFormMessage = signal('');

  readonly loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  async onSubmit(): Promise<void> {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.invalidFormMessage.set('Debe diligenciar los campos correctamente');
      return;
    }

    const payload = this.loginForm.value as LoginPaylaod;

    try {
      await this.authServices.login(payload);
      const role = this.authServices.getCurrentUser()?.role;
      const target = role === 'admin' ? '/admin' : '/user'
      this.errorMessage.set('');
      this.router.navigate([target]);
    } catch (error) {
      console.error('Error al iniciar sesión', error);
      this.errorMessage.set('Credenciales inválidas');
    }

  };  

}
