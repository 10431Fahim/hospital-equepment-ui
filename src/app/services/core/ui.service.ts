import { Injectable, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable, map } from 'rxjs';
import {
  ConfirmDialogComponent,
  ConfirmDialogData,
} from '../../shared/ui/dialog/confirm-dialog.component';

@Injectable({
  providedIn: 'root',
})
export class UiService {
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);

  success(message: string, durationMs = 3000): void {
    this.snackBar.open(message, 'Close', {
      duration: durationMs,
      horizontalPosition: 'end',
      verticalPosition: 'bottom',
      panelClass: ['ui-toast', 'ui-toast--success'],
    });
  }

  error(message: string, durationMs = 4500): void {
    this.snackBar.open(message, 'Close', {
      duration: durationMs,
      horizontalPosition: 'end',
      verticalPosition: 'bottom',
      panelClass: ['ui-toast', 'ui-toast--error'],
    });
  }

  info(message: string, durationMs = 3000): void {
    this.snackBar.open(message, 'Close', {
      duration: durationMs,
      horizontalPosition: 'end',
      verticalPosition: 'bottom',
      panelClass: ['ui-toast'],
    });
  }

  confirm(messageOrOptions: string | ConfirmDialogData): Observable<boolean> {
    const data: ConfirmDialogData =
      typeof messageOrOptions === 'string'
        ? { message: messageOrOptions }
        : messageOrOptions;

    const ref = this.dialog.open(ConfirmDialogComponent, {
      data,
      width: '420px',
      maxWidth: '92vw',
      autoFocus: false,
    });

    return ref.afterClosed().pipe(map((res) => Boolean(res)));
  }
}
