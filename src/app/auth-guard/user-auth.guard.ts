import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { AuthService } from '../services/common/auth.service';

export const userAuthGuard: CanActivateFn = (
  _next: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isUser) {
    authService.autoUserLoggedIn();
  }

  if (!authService.isUser) {
    return router.createUrlTree(['/login'], {
      queryParams:
        state.url && state.url !== '/' ? { navigateFrom: state.url } : {},
    });
  }

  const user = authService.currentUser();
  const isChangePasswordRoute = state.url.startsWith('/change-password');
  if (user?.mustChangePassword && !isChangePasswordRoute) {
    return router.createUrlTree(['/change-password']);
  }

  return true;
};
