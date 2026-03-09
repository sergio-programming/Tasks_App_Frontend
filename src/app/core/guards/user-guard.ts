import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServices } from '../services/auth-services';

export const userGuard: CanActivateFn = () => {
  const authServices = inject(AuthServices);
  const router = inject(Router);
  const currentUser = authServices.getCurrentUser();

  if (!authServices.isLoggedIn() || !currentUser) {
    return router.parseUrl('/login');
  }

  if (currentUser.role !== 'user') {
    return router.parseUrl('/admin');
  }

  return true;
};
