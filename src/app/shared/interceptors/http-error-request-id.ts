import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';

export const httpRequestIdInterceptor: HttpInterceptorFn = (req, next) => {
  const requestId = crypto.randomUUID();

  const reqWithId = req.clone({
    setHeaders: {
      'X-Request-Id': requestId,
    },
  });

  return next(reqWithId).pipe(
    tap({
      error: (error: HttpErrorResponse) => {
        console.error(`[HTTP Error] [${requestId}] ${req.method} ${req.url}`, error);
      },
    })
  );
};
