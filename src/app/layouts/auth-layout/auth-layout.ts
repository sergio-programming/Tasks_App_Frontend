import { Component, signal } from '@angular/core';
import { LoginForm } from '../../features/auth/login-form/login-form';
import { RegisterForm } from '../../features/auth/register-form/register-form';

@Component({
  selector: 'app-auth-layout',
  imports: [LoginForm, RegisterForm],
  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.css',
})
export class AuthLayout {

  readonly isLoginMode = signal(true);

  onChangeMode(): void {
    this.isLoginMode.set(!this.isLoginMode());
  }


}
