import {
  UiService
} from "./chunk-2KSLMDII.js";
import {
  PermissionService,
  STORAGE_KEYS,
  StorageService,
  environment
} from "./chunk-G4PC66XH.js";
import {
  HttpClient,
  Router
} from "./chunk-KSXG423N.js";
import {
  Injectable,
  NgZone,
  catchError,
  computed,
  finalize,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  switchMap,
  tap,
  ɵɵdefineInjectable
} from "./chunk-3NNACKLW.js";

// src/app/services/common/auth.service.ts
var DEFAULT_IDLE_MINUTES = 30;
var ACTIVITY_THROTTLE_MS = 5e3;
var IDLE_CHECK_INTERVAL_MS = 15e3;
var ACTIVITY_EVENTS = [
  "mousemove",
  "mousedown",
  "keydown",
  "touchstart",
  "scroll"
];
var AuthService = class _AuthService {
  get isUser() {
    return this.isLoggedIn();
  }
  constructor() {
    this.http = inject(HttpClient);
    this.router = inject(Router);
    this.ngZone = inject(NgZone);
    this.storageService = inject(StorageService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.apiBase = `${environment.apiBaseLink}/api/auth`;
    this.accessToken = null;
    this.refreshToken = null;
    this.sessionIdleMinutes = DEFAULT_IDLE_MINUTES;
    this.lastActivityAt = Date.now();
    this.lastThrottleAt = 0;
    this.idleIntervalId = null;
    this.activityListenersAttached = false;
    this.sessionValidatedOnBoot = false;
    this.currentUser = signal(null, ...ngDevMode ? [{ debugName: "currentUser" }] : (
      /* istanbul ignore next */
      []
    ));
    this.isLoggedIn = computed(() => Boolean(this.currentUser()) && Boolean(this.accessToken), ...ngDevMode ? [{ debugName: "isLoggedIn" }] : (
      /* istanbul ignore next */
      []
    ));
    this.onUserActivity = () => {
      const now = Date.now();
      if (now - this.lastThrottleAt < ACTIVITY_THROTTLE_MS) {
        return;
      }
      this.lastThrottleAt = now;
      this.lastActivityAt = now;
      this.storageService.storeDataToLocalStorage(now, STORAGE_KEYS.lastActivityAt);
    };
    this.autoUserLoggedIn();
  }
  ngOnDestroy() {
    this.stopIdleMonitor();
  }
  getUserToken() {
    if (!this.accessToken) {
      this.accessToken = this.storageService.getDataFromEncryptLocal(STORAGE_KEYS.accessToken);
    }
    return this.accessToken;
  }
  getRefreshToken() {
    if (!this.refreshToken) {
      this.refreshToken = this.storageService.getDataFromEncryptLocal(STORAGE_KEYS.refreshToken);
    }
    return this.refreshToken;
  }
  getSessionIdleMinutes() {
    return this.sessionIdleMinutes;
  }
  login(payload) {
    return this.http.post(`${this.apiBase}/login`, payload).pipe(switchMap((res) => {
      if (res?.success && res.data?.accessToken && res.data?.user) {
        this.persistSession(res.data);
        return this.permissionService.loadMyPermissions().pipe(map(() => res));
      }
      return of(res);
    }));
  }
  refresh() {
    const token = this.getRefreshToken();
    if (!token) {
      return of(null);
    }
    return this.http.post(`${this.apiBase}/refresh`, {
      refreshToken: token
    }).pipe(map((res) => {
      if (res?.success && res.data?.accessToken) {
        this.persistSession(res.data);
        return res.data.accessToken;
      }
      return null;
    }), catchError(() => of(null)));
  }
  getMe() {
    return this.http.get(`${this.apiBase}/me`).pipe(tap((res) => {
      if (res?.success && res.data?.user) {
        this.updateUserAndIdle(res.data.user, res.data.sessionIdleMinutes);
      }
    }), catchError(() => of(null)));
  }
  changePassword(payload) {
    return this.http.put(`${this.apiBase}/change-password`, payload);
  }
  logout(redirectToLogin = true) {
    const token = this.getUserToken();
    const request$ = token ? this.http.post(`${this.apiBase}/logout`, {}).pipe(catchError(() => of(null))) : of(null);
    request$.pipe(finalize(() => {
      this.clearSession(redirectToLogin);
    })).subscribe();
  }
  clearSession(redirectToLogin = true) {
    this.stopIdleMonitor();
    this.accessToken = null;
    this.refreshToken = null;
    this.sessionIdleMinutes = DEFAULT_IDLE_MINUTES;
    this.sessionValidatedOnBoot = false;
    this.currentUser.set(null);
    this.storageService.removeDataFromEncryptLocal(STORAGE_KEYS.accessToken);
    this.storageService.removeDataFromEncryptLocal(STORAGE_KEYS.refreshToken);
    this.storageService.removeDataFromEncryptLocal(STORAGE_KEYS.userData);
    this.storageService.removeDataFromEncryptLocal(STORAGE_KEYS.sessionIdleMinutes);
    this.storageService.removeLocalData(STORAGE_KEYS.lastActivityAt);
    this.permissionService.clearPermissions();
    if (redirectToLogin) {
      void this.router.navigate(["/login"]);
    }
  }
  autoUserLoggedIn() {
    const storedAccess = this.storageService.getDataFromEncryptLocal(STORAGE_KEYS.accessToken);
    const storedRefresh = this.storageService.getDataFromEncryptLocal(STORAGE_KEYS.refreshToken);
    const storedUser = this.storageService.getDataFromEncryptLocal(STORAGE_KEYS.userData);
    const storedIdle = this.storageService.getDataFromEncryptLocal(STORAGE_KEYS.sessionIdleMinutes);
    const storedActivity = this.storageService.getDataFromLocalStorage(STORAGE_KEYS.lastActivityAt);
    if (!storedAccess || !storedUser) {
      return false;
    }
    const idleMinutes = typeof storedIdle === "number" && storedIdle > 0 ? storedIdle : DEFAULT_IDLE_MINUTES;
    if (typeof storedActivity === "number" && Date.now() - storedActivity > idleMinutes * 60 * 1e3) {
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
      this.getMe().pipe(switchMap((meRes) => meRes?.success ? this.permissionService.loadMyPermissions() : of(false))).subscribe();
    }
    return true;
  }
  persistSession(data) {
    this.accessToken = data.accessToken;
    this.refreshToken = data.refreshToken;
    this.sessionIdleMinutes = typeof data.sessionIdleMinutes === "number" && data.sessionIdleMinutes > 0 ? data.sessionIdleMinutes : DEFAULT_IDLE_MINUTES;
    this.currentUser.set(data.user);
    this.permissionService.setUserRole(data.user.role);
    this.storageService.addDataToEncryptLocal(data.accessToken, STORAGE_KEYS.accessToken);
    this.storageService.addDataToEncryptLocal(data.refreshToken, STORAGE_KEYS.refreshToken);
    this.storageService.addDataToEncryptLocal(data.user, STORAGE_KEYS.userData);
    this.storageService.addDataToEncryptLocal(this.sessionIdleMinutes, STORAGE_KEYS.sessionIdleMinutes);
    this.recordActivityNow();
    this.startIdleMonitor();
  }
  updateUserAndIdle(user, sessionIdleMinutes) {
    this.currentUser.set(user);
    this.permissionService.setUserRole(user.role);
    this.storageService.addDataToEncryptLocal(user, STORAGE_KEYS.userData);
    if (typeof sessionIdleMinutes === "number" && sessionIdleMinutes > 0) {
      this.sessionIdleMinutes = sessionIdleMinutes;
      this.storageService.addDataToEncryptLocal(sessionIdleMinutes, STORAGE_KEYS.sessionIdleMinutes);
    }
  }
  recordActivityNow() {
    const now = Date.now();
    this.lastActivityAt = now;
    this.lastThrottleAt = now;
    this.storageService.storeDataToLocalStorage(now, STORAGE_KEYS.lastActivityAt);
  }
  startIdleMonitor() {
    if (typeof window === "undefined") {
      return;
    }
    this.ngZone.runOutsideAngular(() => {
      if (!this.activityListenersAttached) {
        for (const eventName of ACTIVITY_EVENTS) {
          window.addEventListener(eventName, this.onUserActivity, {
            passive: true
          });
        }
        this.activityListenersAttached = true;
      }
      if (this.idleIntervalId !== null) {
        clearInterval(this.idleIntervalId);
      }
      this.idleIntervalId = setInterval(() => {
        const idleMs = this.sessionIdleMinutes * 60 * 1e3;
        if (Date.now() - this.lastActivityAt >= idleMs) {
          this.ngZone.run(() => {
            this.uiService.info("Session expired due to inactivity. Please log in again.");
            this.logout(true);
          });
        }
      }, IDLE_CHECK_INTERVAL_MS);
    });
  }
  stopIdleMonitor() {
    if (this.idleIntervalId !== null) {
      clearInterval(this.idleIntervalId);
      this.idleIntervalId = null;
    }
    if (this.activityListenersAttached && typeof window !== "undefined") {
      for (const eventName of ACTIVITY_EVENTS) {
        window.removeEventListener(eventName, this.onUserActivity);
      }
      this.activityListenersAttached = false;
    }
  }
  static {
    this.\u0275fac = function AuthService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  AuthService
};
//# sourceMappingURL=chunk-PTCTNOKO.js.map
