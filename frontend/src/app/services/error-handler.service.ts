import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ErrorHandlerService {
  handleError(error: any, context?: string): void {
    const errorMessage = error?.message || 'An unexpected error occurred';
    const errorContext = context ? `[${context}]` : '';
    
    console.error(`Error ${errorContext}:`, {
      message: errorMessage,
      error: error,
      timestamp: new Date().toISOString(),
    });

    // In a production app, you might want to send this to an error tracking service
    // Example: this.errorTrackingService.logError(error, context);
  }

  formatErrorMessage(error: any): string {
    if (typeof error === 'string') {
      return error;
    }
    if (error?.message) {
      return error.message;
    }
    return 'An unexpected error occurred. Please try again.';
  }
}

