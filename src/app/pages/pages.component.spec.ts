import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppComponent } from '../app.component';
import { appConfig } from '../app.config';

describe('PagesComponent post-login navigation', () => {
  it('navigates from /login to /dashboard and renders sidebar, topbar, and dashboard', async () => {
    localStorage.clear();
    sessionStorage.clear();

    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [...appConfig.providers, provideHttpClientTesting()],
    }).compileComponents();

    const httpMock = TestBed.inject(HttpTestingController);
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(AppComponent);

    await router.navigateByUrl('/login');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const emailInput: HTMLInputElement =
      fixture.nativeElement.querySelector('input[type=email]');
    const passInput: HTMLInputElement =
      fixture.nativeElement.querySelector('input[type=password]');
    emailInput.value = 'owner@softlabit.com';
    emailInput.dispatchEvent(new Event('input'));
    passInput.value = 'Admin@1234';
    passInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    httpMock
      .expectOne((r) => r.url.endsWith('/api/auth/login'))
      .flush({
        success: true,
        data: {
          accessToken: 'test-access-token',
          refreshToken: 'test-refresh-token',
          sessionIdleMinutes: 30,
          user: {
            _id: '507f1f77bcf86cd799439011',
            name: 'Owner',
            email: 'owner@softlabit.com',
            phone: null,
            role: 'owner',
            isActive: true,
            mustChangePassword: false,
          },
        },
      });

    httpMock
      .expectOne((r) => r.url.endsWith('/api/permission/my-permissions'))
      .flush({
        success: true,
        data: {
          role: 'owner',
          canSeeCost: true,
          canSeeProfit: true,
          canSeeBank: true,
          modules: { dashboard: { view: true } },
        },
      });

    await fixture.whenStable();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    for (const req of httpMock.match(() => true)) {
      req.flush({ success: true, data: null });
    }

    const el: HTMLElement = fixture.nativeElement;
    expect(router.url).toBe('/dashboard');
    expect(el.querySelector('app-sidebar')).toBeTruthy();
    expect(el.querySelectorAll('.sidebar__link').length).toBeGreaterThan(50);
    expect(el.querySelector('app-topbar')).toBeTruthy();
    expect(el.querySelector('app-dashboard')).toBeTruthy();
  });
});
