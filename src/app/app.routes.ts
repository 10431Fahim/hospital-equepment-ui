import { Routes } from '@angular/router';
import { userAuthGuard } from './auth-guard/user-auth.guard';
import { userAuthStateGuard } from './auth-guard/user-auth-state.guard';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [userAuthStateGuard],
    loadComponent: () =>
      import('./pages/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'change-password',
    canActivate: [userAuthGuard],
    loadComponent: () =>
      import('./pages/change-password/change-password.component').then(
        (m) => m.ChangePasswordComponent,
      ),
  },
  {
    path: '',
    canActivate: [userAuthGuard],
    loadChildren: () =>
      import('./pages/pages.routes').then((m) => m.routes),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
