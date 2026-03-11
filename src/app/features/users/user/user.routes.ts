import { Routes } from '@angular/router';

import { UserDashboard } from './user-dashboard/user-dashboard';


export const UserRoutes: Routes = [
  { 
    path: 'dashboard', 
    component: UserDashboard,
    title: 'User Dashboard'
  },
  { 
    path: 'tasks', 
    loadChildren: () => import('../../tasks/task.routes').then(m => m.TaskRoutes) 
  },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];