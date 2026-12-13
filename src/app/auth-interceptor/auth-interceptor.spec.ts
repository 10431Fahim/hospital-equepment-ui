import {
  HttpClient,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Observable, Subject, of, throwError } from 'rxjs';
import { AuthService } from '../services/common/auth.service';
import { authInterceptor } from './auth-interceptor';

describe('authInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let authServiceSpy: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    authServiceSpy = jasmine.createSpyObj<AuthService>('AuthService', [
      'getUserToken',
      'refresh',
      'clearSession',
    ]);
    authServiceSpy.getUserToken.and.returnValue('expired-token');

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: authServiceSpy },
      ],
    });

    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('attaches Bearer token to non-auth requests and skips auth endpoints', () => {
    http.get('/api/hospital/get-all').subscribe();
    const apiReq = httpMock.expectOne('/api/hospital/get-all');
    expect(apiReq.request.headers.get('Authorization')).toBe(
      'Bearer expired-token',
    );
    apiReq.flush({ success: true });

    http.post('/api/auth/login', {}).subscribe();
    const loginReq = httpMock.expectOne('/api/auth/login');
    expect(loginReq.request.headers.has('Authorization')).toBeFalse();
    loginReq.flush({ success: true });
  });

  it('performs single-flight refresh on 401 and retries queued requests with new token', () => {
    const refresh$ = new Subject<string | null>();
    authServiceSpy.refresh.and.returnValue(refresh$.asObservable());

    let res1: unknown;
    let res2: unknown;

    http.get('/api/case/list').subscribe((r) => (res1 = r));
    http.get('/api/stock/lots').subscribe((r) => (res2 = r));

    const firstReq = httpMock.expectOne('/api/case/list');
    const secondReq = httpMock.expectOne('/api/stock/lots');

    firstReq.flush({ message: 'Unauthorized' }, { status: 401, statusText: 'Unauthorized' });
    secondReq.flush({ message: 'Unauthorized' }, { status: 401, statusText: 'Unauthorized' });

    expect(authServiceSpy.refresh).toHaveBeenCalledTimes(1);

    refresh$.next('fresh-token');
    refresh$.complete();

    const retry1 = httpMock.expectOne('/api/case/list');
    const retry2 = httpMock.expectOne('/api/stock/lots');

    expect(retry1.request.headers.get('Authorization')).toBe('Bearer fresh-token');
    expect(retry2.request.headers.get('Authorization')).toBe('Bearer fresh-token');

    retry1.flush({ success: true, id: 1 });
    retry2.flush({ success: true, id: 2 });

    expect(res1).toEqual({ success: true, id: 1 });
    expect(res2).toEqual({ success: true, id: 2 });
  });

  it('clears session when refresh returns null or errors', () => {
    authServiceSpy.refresh.and.returnValue(of(null));

    let failed = false;
    http.get('/api/case/list').subscribe({
      error: () => {
        failed = true;
      },
    });

    const req = httpMock.expectOne('/api/case/list');
    req.flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(failed).toBeTrue();
    expect(authServiceSpy.clearSession).toHaveBeenCalledWith(true);

    authServiceSpy.clearSession.calls.reset();
    authServiceSpy.refresh.and.returnValue(
      throwError(() => new Error('refresh failed')) as Observable<string | null>,
    );

    let failed2 = false;
    http.get('/api/case/list').subscribe({
      error: () => {
        failed2 = true;
      },
    });

    const req2 = httpMock.expectOne('/api/case/list');
    req2.flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(failed2).toBeTrue();
    expect(authServiceSpy.clearSession).toHaveBeenCalledWith(true);
  });
});
