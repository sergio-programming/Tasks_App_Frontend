import { Routes } from '@angular/router';

import { AdminDashboard } from './admin-dashboard/admin-dashboard';


export const AdminRoutes: Routes = [
  { 
    path: 'dashboard', 
    component: AdminDashboard,
    title: 'Admin Dashboardx'
  },
  { 
    path: 'user-management', 
    loadChildren: () => import('../user-management/user.management.routes').then(m => m.UserManagementRoutes) 
  },
  { 
    path: 'tasks', 
    loadChildren: () => import('../../tasks/task.routes').then(m => m.TaskRoutes) 
  },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];