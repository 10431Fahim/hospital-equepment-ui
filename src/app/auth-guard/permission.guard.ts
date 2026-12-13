import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { PermissionService } from '../services/core/permission.service';
import { UiService } from '../services/core/ui.service';

export const permissionGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
) => {
  const permissionService = inject(PermissionService);
  const router = inject(Router);
  const uiService = inject(UiService);

  const ownerOnly = Boolean(route.data?.['ownerOnly']);
  if (ownerOnly && !permissionService.isOwner()) {
    uiService.error('You do not have permission to access this page.');
    return router.parseUrl('/dashboard');
  }

  const requiresProfit = Boolean(route.data?.['requiresProfit']);
  if (requiresProfit && !permissionService.canSeeProfit()) {
    uiService.error('You do not have permission to view profit reports.');
    return router.parseUrl('/dashboard');
  }

  const requiresBank = Boolean(route.data?.['requiresBank']);
  if (requiresBank && !permissionService.canSeeBank()) {
    uiService.error('You do not have permission to view cash and bank reports.');
    return router.parseUrl('/dashboard');
  }

  const module = route.data?.['module'] as string | undefined;
  const action = (route.data?.['action'] as string | undefined) || 'view';

  if (module && !permissionService.can(module, action)) {
    uiService.error('You do not have permission to access this page.');
    return router.parseUrl('/dashboard');
  }

  return true;
};
