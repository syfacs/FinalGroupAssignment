import {
  HttpContextToken,
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { JwtTokenService } from './jwt-token.service';

const RETRY_AFTER_AUTH = new HttpContextToken<boolean>(() => false);

@Injectable()
export class JwtAuthInterceptor implements HttpInterceptor {
  private readonly jwtTokenService = inject(JwtTokenService);

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (!this.shouldAttachToken(req.url)) {
      return next.handle(req);
    }

    return this.jwtTokenService.getToken().pipe(
      switchMap((token) =>
        next.handle(
          req.clone({
            setHeaders: { Authorization: `Bearer ${token}` },
          })
        )
      ),
      catchError((error: unknown) => {
        if (
          error instanceof HttpErrorResponse &&
          error.status === 401 &&
          !req.context.get(RETRY_AFTER_AUTH)
        ) {
          return this.jwtTokenService.getToken(true).pipe(
            switchMap((freshToken) =>
              next.handle(
                req.clone({
                  setHeaders: { Authorization: `Bearer ${freshToken}` },
                  context: req.context.set(RETRY_AFTER_AUTH, true),
                })
              )
            )
          );
        }
        return throwError(() => error);
      })
    );
  }

  private shouldAttachToken(url: string): boolean {
    const lowerUrl = url.toLowerCase();
    if (lowerUrl.includes('/api/jwttoken/post')) {
      return false;
    }
    if (url.startsWith('/api/')) {
      return true;
    }
    const baseUrl = environment.apiBaseUrl.replace(/\/+$/, '').toLowerCase();
    if (!baseUrl) {
      return false;
    }
    return lowerUrl.startsWith(`${baseUrl}/api/`);
  }
}
