import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { filter } from 'rxjs';
import { UiService } from './services/core/ui.service';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet></router-outlet>',
})
export class AppComponent implements OnInit {
  private readonly swUpdate = inject(SwUpdate, { optional: true });
  private readonly uiService = inject(UiService);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    if (!this.swUpdate?.isEnabled) {
      return;
    }

    this.swUpdate.versionUpdates
      .pipe(
        filter((evt): evt is VersionReadyEvent => evt.type === 'VERSION_READY'),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.uiService.info('App updated. Reloading to apply the latest version...');
        void this.swUpdate?.activateUpdate().then(() => {
          document.location.reload();
        });
      });
  }
}
