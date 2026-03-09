import { Component, inject } from '@angular/core';
import { Router, RouterLinkActive, RouterLinkWithHref } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthServices } from '../../../core/services/auth-services';

@Component({
  selector: 'app-header-component',
  imports: [RouterLinkActive, RouterLinkWithHref, CommonModule],
  templateUrl: './header-component.html',
  styleUrl: './header-component.css',
})
export class HeaderComponent {

  private readonly authServices = inject(AuthServices);
  private readonly router = inject(Router);

  get user() {
    return this.authServices.getCurrentUser();
  }

  get links() {
    const role = this.user?.role;

    if (role === 'admin') {
      return [
        { label: 'Dashboard', path: '/admin/dashboard', icon: 'fas fa-chart-line' },
        { label: 'Usuarios', path: '/admin/user-management', icon: 'fas fa-users' },
        { label: 'Tareas', path: '/admin/tasks', icon: 'fas fa-tasks' }
      ]
    }

    return [
      { label: 'Dashboard', path: '/user/dashboard', icon: 'fas fa-chart-line' },
      { label: 'Tareas', path: '/user/tasks', icon: 'fas fa-tasks' }
    ]

  }

  async onLogout(): Promise<void> {
    try {
      await this.authServices.logout();
      this.router.navigate(['/auth/login'])
    } catch (error) {
      console.error('Error al cerrar sesión: ', error);        
    }
  }

}
