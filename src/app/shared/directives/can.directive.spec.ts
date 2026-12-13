import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { PermissionService } from '../../services/core/permission.service';
import { CanDirective } from './can.directive';

@Component({
  standalone: true,
  imports: [CanDirective],
  template: `
    <button *appCan="['cases', 'create']" class="btn-create">New case</button>
    <button *appCan="['cases', 'cancel']" class="btn-cancel">Cancel case</button>
    <span *appCan="'profitLoss'" class="profit-badge">Profit</span>
  `,
})
class CanDirectiveHostComponent {}

describe('CanDirective', () => {
  const allowedSet = signal<Set<string>>(new Set(['cases:create']));

  const permissionMock = {
    can: (module: string, action = 'view') =>
      allowedSet().has(`${module}:${action}`),
  };

  beforeEach(async () => {
    allowedSet.set(new Set(['cases:create']));

    await TestBed.configureTestingModule({
      imports: [CanDirectiveHostComponent],
      providers: [{ provide: PermissionService, useValue: permissionMock }],
    }).compileComponents();
  });

  it('shows permitted actions and hides restricted actions', () => {
    const fixture = TestBed.createComponent(CanDirectiveHostComponent);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.btn-create')).toBeTruthy();
    expect(el.querySelector('.btn-cancel')).toBeNull();
    expect(el.querySelector('.profit-badge')).toBeNull();
  });

  it('reactively updates DOM when permissions change', () => {
    const fixture = TestBed.createComponent(CanDirectiveHostComponent);
    fixture.detectChanges();

    allowedSet.set(new Set(['cases:create', 'cases:cancel', 'profitLoss:view']));
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.btn-create')).toBeTruthy();
    expect(el.querySelector('.btn-cancel')).toBeTruthy();
    expect(el.querySelector('.profit-badge')).toBeTruthy();

    allowedSet.set(new Set());
    fixture.detectChanges();

    expect(el.querySelector('.btn-create')).toBeNull();
    expect(el.querySelector('.btn-cancel')).toBeNull();
    expect(el.querySelector('.profit-badge')).toBeNull();
  });
});
