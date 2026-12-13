import {
  Directive,
  Input,
  TemplateRef,
  ViewContainerRef,
  effect,
  inject,
  signal,
} from '@angular/core';
import { PermissionService } from '../../services/core/permission.service';

@Directive({
  selector: '[appCan]',
  standalone: true,
})
export class CanDirective {
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly permissionService = inject(PermissionService);

  private readonly requirement = signal<{ module: string; action: string } | null>(
    null,
  );
  private hasView = false;

  @Input()
  set appCan(value: string | [string, string?]) {
    if (Array.isArray(value)) {
      this.requirement.set({
        module: value[0],
        action: value[1] || 'view',
      });
    } else if (typeof value === 'string' && value.length > 0) {
      this.requirement.set({
        module: value,
        action: 'view',
      });
    } else {
      this.requirement.set(null);
    }
  }

  constructor() {
    effect(() => {
      const req = this.requirement();
      const allowed = req
        ? this.permissionService.can(req.module, req.action)
        : false;

      if (allowed && !this.hasView) {
        this.viewContainer.createEmbeddedView(this.templateRef);
        this.hasView = true;
      } else if (!allowed && this.hasView) {
        this.viewContainer.clear();
        this.hasView = false;
      }
    });
  }
}
