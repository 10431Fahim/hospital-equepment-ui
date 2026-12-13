import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/common/auth.service';

export const userAuthStateGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isUser) {
    authService.autoUserLoggedIn();
  }

  if (!authService.isUser) {
    return true;
  }

  const user = authService.currentUser();
  if (user?.mustChangePassword) {
    return router.parseUrl('/change-password');
  }

  return router.parseUrl('/dashboard');
};
