import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EmptyStateComponent } from '../../shared/ui/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/ui/page-header/page-header.component';

@Component({
  standalone: true,
  selector: 'app-shell-placeholder',
  imports: [CommonModule, PageHeaderComponent, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header [title]="title" />
    <app-empty-state
      [title]="title"
      message="This screen is not implemented yet."
    />
  `,
})
export class ShellPlaceholderComponent {
  private readonly route = inject(ActivatedRoute);
  readonly title: string =
    (this.route.snapshot?.data?.['title'] as string | undefined) ?? 'Coming soon';
}
