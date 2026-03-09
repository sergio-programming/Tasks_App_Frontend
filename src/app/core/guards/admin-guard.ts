import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServices } from '../services/auth-services';

export const adminGuard: CanActivateFn = () => {
  const authServices = inject(AuthServices);
  const router = inject(Router);
  const currentUser = authServices.getCurrentUser();

  if (!authServices.isLoggedIn() || !currentUser) {
    return router.parseUrl('/login');
  }

  if (currentUser.role !== 'admin') {
    return router.parseUrl('/user');
  }

  return true;
};
