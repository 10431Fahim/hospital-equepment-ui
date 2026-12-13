import {
  HttpErrorResponse,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import {
  BehaviorSubject,
  catchError,
  filter,
  finalize,
  switchMap,
  take,
  throwError,
} from 'rxjs';
import { AuthService } from '../services/common/auth.service';

let isRefreshing = false;
const refreshTokenSubject = new BehaviorSubject<string | null | undefined>(
  undefined,
);

function isAuthBypassUrl(url: string): boolean {
  return url.includes('/api/auth/login') || url.includes('/api/auth/refresh');
}

function withBearerToken(
  req: HttpRequest<unknown>,
  token: string,
): HttpRequest<unknown> {
  return req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  if (isAuthBypassUrl(req.url)) {
    return next(req);
  }

  const token = authService.getUserToken();
  const authReq = token ? withBearerToken(req, token) : req;

  return next(authReq).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse) || error.status !== 401) {
        return throwError(() => error);
      }

      if (req.url.includes('/api/auth/logout')) {
        authService.clearSession(true);
        return throwError(() => error);
      }

      if (isRefreshing) {
        return refreshTokenSubject.pipe(
          filter((newToken): newToken is string | null => newToken !== undefined),
          take(1),
          switchMap((newToken) => {
            if (!newToken) {
              return throwError(() => error);
            }
            return next(withBearerToken(req, newToken));
          }),
        );
      }

      isRefreshing = true;
      refreshTokenSubject.next(undefined);

      return authService.refresh().pipe(
        switchMap((newToken) => {
          refreshTokenSubject.next(newToken);
          if (!newToken) {
            authService.clearSession(true);
            return throwError(() => error);
          }
          return next(withBearerToken(req, newToken));
        }),
        catchError((refreshErr) => {
          refreshTokenSubject.next(null);
          authService.clearSession(true);
          return throwError(() => refreshErr);
        }),
        finalize(() => {
          isRefreshing = false;
        }),
      );
    }),
  );
};
