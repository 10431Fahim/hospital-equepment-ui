import { ErrorHandler, Injectable } from '@angular/core';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: any): void {
    const chunkFailedMessage = /Loading chunk [\d]+ failed/;
    const moduleFailedMessage = /Failed to fetch dynamically imported module/;

    if (
      (error?.message &&
        (chunkFailedMessage.test(error.message) || moduleFailedMessage.test(error.message))) ||
      (error?.originalError?.message &&
        (chunkFailedMessage.test(error.originalError.message) ||
          moduleFailedMessage.test(error.originalError.message)))
    ) {
      console.warn('Chunk load error detected. Reloading page...');
      window.location.reload();
    } else {
      console.error(error);
    }
  }
}
