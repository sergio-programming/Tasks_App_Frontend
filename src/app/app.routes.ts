import { Routes } from '@angular/router';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { DashboardLayout } from './layouts/dashboard-layout/dashboard-layout';
import { adminGuard } from './core/guards/admin-guard';
import { userGuard } from './core/guards/user-guard';

export const routes: Routes = [
  {
    path: 'login',
    component: AuthLayout,
    title: 'Login'
  },
  {
    path: 'admin',
    component: DashboardLayout,
    canActivate: [adminGuard],
    loadChildren: () => import('./features/users/admin/admin.routes').then(m => m.AdminRoutes)
  },
  {
    path: 'user',
    component: DashboardLayout,
    canActivate: [userGuard],
    loadChildren: () => import('./features/users/user/user.routes').then(m => m.UserRoutes)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
