import { Component, inject, signal, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { User } from '../../user.model';
import { UserServices } from '../../../../core/services/user-services';

@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {

  users: User [] = [];

  private readonly userServices = inject(UserServices);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly notificationMessage = signal('');
  readonly isLoading = signal(false);

  ngOnInit(): void {
      this.loadUsers();
  }

  async loadUsers(): Promise<void> {
    this.isLoading.set(true);
    this.notificationMessage.set('');
    try {
      const data = await this.userServices.getUsers();
      this.users = data ?? [];
      if (this.users.length === 0) {
        this.notificationMessage.set('No hay usuarios registrados actualmente');
      }
    } catch (error: any) {
      console.error('Error crítico al cargar los usuarios: ', error);
      this.notificationMessage.set(error.error?.message || 'Error de conexión al servidor');
    } finally {
      this.isLoading.set(false);
    }
  }

  async onDeleteUser(_id: string): Promise<void> {
    if (confirm('¿Estas seguro de eliminar este usuario?')) {
      this.isLoading.set(true);
      try {
        const response = await this.userServices.deleteUser(_id);
        this.notificationMessage.set(response.message);
        await this.loadUsers();
      } catch (error: any) {
        console.error('Error al eliminar el usuario: ', error);
        this.notificationMessage.set(error.error?.message || 'Error al eliminar el usuario');        
      } finally {
        this.isLoading.set(false);
      }
    }
  }

  async onCancelUser(_id: string): Promise<void> {
    if (confirm('¿Estas seguro de cancelar este usuario?')) {
      this.isLoading.set(true);
      try {
        const response = await this.userServices.cancelUser(_id);
        this.notificationMessage.set(response.message);
        await this.loadUsers();
      } catch (error: any) {
        console.error('Error al cancelar el usuario: ', error);
        this.notificationMessage.set(error.error?.message || 'Error al cancelar el usuario');        
      } finally {
        this.isLoading.set(false);
      }
    }
  }

  async onActiveUser(_id: string): Promise<void> {
    if (confirm('¿Estas seguro de activar este usuario?')) {
      this.isLoading.set(true);
      try {
        const response = await this.userServices.activeUser(_id);
        this.notificationMessage.set(response.message);
        await this.loadUsers();
      } catch (error: any) {
        console.error('Error al activar el usuario: ', error);
        this.notificationMessage.set(error.error?.message || 'Error al activar el usuario');        
      } finally {
        this.isLoading.set(false);
      }
    }
  }

  onRedirectCreateUserForm(): void {
      this.userServices.setUserToEdit(null);
      this.router.navigate(['./crear'], { relativeTo: this.route });
    }
  
    onRedirectUpdateUserForm(user: User): void {
      this.userServices.setUserToEdit(user);
      this.router.navigate(['./editar', user._id], { relativeTo: this.route });
    }


}
