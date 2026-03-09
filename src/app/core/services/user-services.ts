import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User, UserCreate, UserResponse, UserUpdate } from '../../features/users/user.model';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserServices {

  private apiUrl = 'http://localhost:3000/api/users';
  private readonly http = inject(HttpClient);

  private selectedUser = signal<User | null>(null);

  async getUsers(): Promise<User[]> {
    return await firstValueFrom(
      this.http.get<User[]>(`${this.apiUrl}`)
    );
  }

  async getUser(_id: string): Promise<User> {
    return await firstValueFrom(
      this.http.get<User>(`${this.apiUrl}/${_id}`)
    );
  }

  async createUser(data: UserCreate): Promise<UserResponse> {
    return await firstValueFrom(
      this.http.post<UserResponse>(`${this.apiUrl}`, data)
    );
  }
  
  async updateUser(_id: string, data: UserUpdate): Promise<UserResponse> {
    return await firstValueFrom(
      this.http.put<UserResponse>(`${this.apiUrl}/${_id}`, data)
    );
  }

  async deleteUser(_id: string): Promise<UserResponse> {
    return await firstValueFrom(
      this.http.delete<UserResponse>(`${this.apiUrl}/${_id}`)
    );
  }

  async cancelUser(_id: string): Promise<UserResponse> {
    return await firstValueFrom(
      this.http.patch<UserResponse>(`${this.apiUrl}/${_id}/cancel`, null)
    )
  }

  async activeUser(_id: string): Promise<UserResponse> {
    return await firstValueFrom(
      this.http.patch<UserResponse>(`${this.apiUrl}/${_id}/active`, null)
    )
  }

  setUserToEdit(user: User | null) {
    this.selectedUser.set(user);
  }

  getUsertoEdit() {
    return this.selectedUser();
  }

}
