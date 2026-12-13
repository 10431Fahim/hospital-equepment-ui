import { HttpClient } from '@angular/common/http';
import {
  Injectable,
  NgZone,
  OnDestroy,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import {
  Observable,
  catchError,
  finalize,
  map,
  of,
  switchMap,
  tap,
} from 'rxjs';
import { environment } from '../../../environments/environment';
import { STORAGE_KEYS } from '../../core/utils/storage-keys';
import {
  AuthUser,
  ChangePasswordRequest,
  LoginRequest,
  LoginResponseData,
  MeResponseData,
} from '../../interfaces/common/auth.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';
import { PermissionService } from '../core/permission.service';
import { StorageService } from '../core/storage.service';
import { UiService } from '../core/ui.service';

const DEFAULT_IDLE_MINUTES = 30;
const ACTIVITY_THROTTLE_MS = 5000;
const IDLE_CHECK_INTERVAL_MS = 15000;
const ACTIVITY_EVENTS: ReadonlyArray<keyof WindowEventMap> = [
  'mousemove',
  'mousedown',
  'keydown',
  'touchstart',
  'scroll',
];

@Injectable({
  providedIn: 'root',
})
export class AuthService implements OnDestroy {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly ngZone = inject(NgZone);
  private readonly storageService = inject(StorageService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  private readonly apiBase = `${environment.apiBaseLink}/api/auth`;

  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private sessionIdleMinutes = DEFAULT_IDLE_MINUTES;
  private lastActivityAt = Date.now();
  private lastThrottleAt = 0;
  private idleIntervalId: ReturnType<typeof setInterval> | null = null;
  private activityListenersAttached = false;
  private sessionValidatedOnBoot = false;

  readonly currentUser = signal<AuthUser | null>(null);
  readonly isLoggedIn = computed(
    () => Boolean(this.currentUser()) && Boolean(this.accessToken),
  );

  get isUser(): boolean {
    return this.isLoggedIn();
  }

  private readonly onUserActivity = (): void => {
    const now = Date.now();
    if (now - this.lastThrottleAt < ACTIVITY_THROTTLE_MS) {
      return;
    }
    this.lastThrottleAt = now;
    this.lastActivityAt = now;
    this.storageService.storeDataToLocalStorage(
      now,
      STORAGE_KEYS.lastActivityAt,
    );
  };

  constructor() {
    this.autoUserLoggedIn();
  }

  ngOnDestroy(): void {
    this.stopIdleMonitor();
  }

  getUserToken(): string | null {
    if (!this.accessToken) {
      this.accessToken = this.storageService.getDataFromEncryptLocal<string>(
        STORAGE_KEYS.accessToken,
      );
    }
    return this.accessToken;
  }

  getRefreshToken(): string | null {
    if (!this.refreshToken) {
      this.refreshToken = this.storageService.getDataFromEncryptLocal<string>(
        STORAGE_KEYS.refreshToken,
      );
    }
    return this.refreshToken;
  }

  getSessionIdleMinutes(): number {
    return this.sessionIdleMinutes;
  }

  login(payload: LoginRequest): Observable<ResponsePayload<LoginResponseData>> {
    return this.http
      .post<ResponsePayload<LoginResponseData>>(`${this.apiBase}/login`, payload)
      .pipe(
        switchMap((res) => {
          if (res?.success && res.data?.accessToken && res.data?.user) {
            this.persistSession(res.data);
            return this.permissionService
              .loadMyPermissions()
              .pipe(map(() => res));
          }
          return of(res);
        }),
      );
  }

  refresh(): Observable<string | null> {
    const token = this.getRefreshToken();
    if (!token) {
      return of(null);
    }

    return this.http
      .post<ResponsePayload<LoginResponseData>>(`${this.apiBase}/refresh`, {
        refreshToken: token,
      })
      .pipe(
        map((res) => {
          if (res?.success && res.data?.accessToken) {
            this.persistSession(res.data);
            return res.data.accessToken;
          }
          return null;
        }),
        catchError(() => of(null)),
      );
  }

  getMe(): Observable<ResponsePayload<MeResponseData> | null> {
    return this.http
      .get<ResponsePayload<MeResponseData>>(`${this.apiBase}/me`)
      .pipe(
        tap((res) => {
          if (res?.success && res.data?.user) {
            this.updateUserAndIdle(
              res.data.user,
              res.data.sessionIdleMinutes,
            );
          }
        }),
        catchError(() => of(null)),
      );
  }

  changePassword(payload: ChangePasswordRequest): Observable<ResponsePayload> {
    return this.http.put<ResponsePayload>(
      `${this.apiBase}/change-password`,
      payload,
    );
  }

  logout(redirectToLogin = true): void {
    const token = this.getUserToken();
    const request$ = token
      ? this.http
          .post<ResponsePayload>(`${this.apiBase}/logout`, {})
          .pipe(catchError(() => of(null)))
      : of(null);

    request$
      .pipe(
        finalize(() => {
          this.clearSession(redirectToLogin);
        }),
      )
      .subscribe();
  }

  clearSession(redirectToLogin = true): void {
    this.stopIdleMonitor();
    this.accessToken = null;
    this.refreshToken = null;
    this.sessionIdleMinutes = DEFAULT_IDLE_MINUTES;
    this.sessionValidatedOnBoot = false;
    this.currentUser.set(null);

    this.storageService.removeDataFromEncryptLocal(STORAGE_KEYS.accessToken);
    this.storageService.removeDataFromEncryptLocal(STORAGE_KEYS.refreshToken);
    this.storageService.removeDataFromEncryptLocal(STORAGE_KEYS.userData);
    this.storageService.removeDataFromEncryptLocal(
      STORAGE_KEYS.sessionIdleMinutes,
    );
    this.storageService.removeLocalData(STORAGE_KEYS.lastActivityAt);

    this.permissionService.clearPermissions();

    if (redirectToLogin) {
      void this.router.navigate(['/login']);
    }
  }

  autoUserLoggedIn(): boolean {
    const storedAccess = this.storageService.getDataFromEncryptLocal<string>(
      STORAGE_KEYS.accessToken,
    );
    const storedRefresh = this.storageService.getDataFromEncryptLocal<string>(
      STORAGE_KEYS.refreshToken,
    );
    const storedUser = this.storageService.getDataFromEncryptLocal<AuthUser>(
      STORAGE_KEYS.userData,
    );
    const storedIdle = this.storageService.getDataFromEncryptLocal<number>(
      STORAGE_KEYS.sessionIdleMinutes,
    );
    const storedActivity = this.storageService.getDataFromLocalStorage<number>(
      STORAGE_KEYS.lastActivityAt,
    );

    if (!storedAccess || !storedUser) {
      return false;
    }

    const idleMinutes =
      typeof storedIdle === 'number' && storedIdle > 0
        ? storedIdle
        : DEFAULT_IDLE_MINUTES;

    if (
      typeof storedActivity === 'number' &&
      Date.now() - storedActivity > idleMinutes * 60 * 1000
    ) {
      this.clearSession(false);
      return false;
    }

    this.accessToken = storedAccess;
    this.refreshToken = storedRefresh;
    this.sessionIdleMinutes = idleMinutes;
    this.currentUser.set(storedUser);
    this.permissionService.restoreFromStorage(storedUser.role);
    this.recordActivityNow();
    this.startIdleMonitor();

    if (!this.sessionValidatedOnBoot) {
      this.sessionValidatedOnBoot = true;
      this.getMe()
        .pipe(
          switchMap((meRes) =>
            meRes?.success ? this.permissionService.loadMyPermissions() : of(false),
          ),
        )
        .subscribe();
    }

    return true;
  }

  private persistSession(data: LoginResponseData): void {
    this.accessToken = data.accessToken;
    this.refreshToken = data.refreshToken;
    this.sessionIdleMinutes =
      typeof data.sessionIdleMinutes === 'number' &&
      data.sessionIdleMinutes > 0
        ? data.sessionIdleMinutes
        : DEFAULT_IDLE_MINUTES;

    this.currentUser.set(data.user);
    this.permissionService.setUserRole(data.user.role);

    this.storageService.addDataToEncryptLocal(
      data.accessToken,
      STORAGE_KEYS.accessToken,
    );
    this.storageService.addDataToEncryptLocal(
      data.refreshToken,
      STORAGE_KEYS.refreshToken,
    );
    this.storageService.addDataToEncryptLocal(data.user, STORAGE_KEYS.userData);
    this.storageService.addDataToEncryptLocal(
      this.sessionIdleMinutes,
      STORAGE_KEYS.sessionIdleMinutes,
    );

    this.recordActivityNow();
    this.startIdleMonitor();
  }

  private updateUserAndIdle(user: AuthUser, sessionIdleMinutes?: number): void {
    this.currentUser.set(user);
    this.permissionService.setUserRole(user.role);
    this.storageService.addDataToEncryptLocal(user, STORAGE_KEYS.userData);

    if (typeof sessionIdleMinutes === 'number' && sessionIdleMinutes > 0) {
      this.sessionIdleMinutes = sessionIdleMinutes;
      this.storageService.addDataToEncryptLocal(
        sessionIdleMinutes,
        STORAGE_KEYS.sessionIdleMinutes,
      );
    }
  }

  private recordActivityNow(): void {
    const now = Date.now();
    this.lastActivityAt = now;
    this.lastThrottleAt = now;
    this.storageService.storeDataToLocalStorage(
      now,
      STORAGE_KEYS.lastActivityAt,
    );
  }

  private startIdleMonitor(): void {
    if (typeof window === 'undefined') {
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      if (!this.activityListenersAttached) {
        for (const eventName of ACTIVITY_EVENTS) {
          window.addEventListener(eventName, this.onUserActivity, {
            passive: true,
          });
        }
        this.activityListenersAttached = true;
      }

      if (this.idleIntervalId !== null) {
        clearInterval(this.idleIntervalId);
      }

      this.idleIntervalId = setInterval(() => {
        const idleMs = this.sessionIdleMinutes * 60 * 1000;
        if (Date.now() - this.lastActivityAt >= idleMs) {
          this.ngZone.run(() => {
            this.uiService.info(
              'Session expired due to inactivity. Please log in again.',
            );
            this.logout(true);
          });
        }
      }, IDLE_CHECK_INTERVAL_MS);
    });
  }

  private stopIdleMonitor(): void {
    if (this.idleIntervalId !== null) {
      clearInterval(this.idleIntervalId);
      this.idleIntervalId = null;
    }
    if (this.activityListenersAttached && typeof window !== 'undefined') {
      for (const eventName of ACTIVITY_EVENTS) {
        window.removeEventListener(eventName, this.onUserActivity);
      }
      this.activityListenersAttached = false;
    }
  }
}
