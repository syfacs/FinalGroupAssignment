import { Injectable } from '@angular/core';
import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { JwtTokenService } from '../services/jwt-token.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  // Injects JwtTokenService to fetch and refresh the app-level JWT token
  constructor(private jwtTokenService: JwtTokenService) {}

  // Intercepts every outgoing HTTP request to attach Bearer token and retry once on HTTP 401
  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // Only attach JWT token to requests targeting our Loyalty API (and never the token endpoint itself)
    if (!this.isLoyaltyApiRequest(req.url)) {
      return next.handle(req);
    }

    return this.jwtTokenService.getToken().pipe(
      switchMap((token) => {
        const authReq = this.addAuthHeader(req, token);

        return next.handle(authReq).pipe(
          catchError((error: unknown) => {
            // Retry once on 401 (or status 0, which browsers report when a 401 lacks CORS headers)
            if (
              error instanceof HttpErrorResponse &&
              (error.status === 401 || error.status === 0)
            ) {
              return this.retryWithFreshToken(req, next);
            }
            return throwError(() => error);
          })
        );
      })
    );
  }

  // Checks whether the request URL belongs to our Loyalty API and is not the token endpoint
  private isLoyaltyApiRequest(url: string): boolean {
    const isOurApi = url.startsWith(environment.apiBaseUrl);
    const isTokenEndpoint = url.toLowerCase().includes('/api/jwttoken/post');
    return isOurApi && !isTokenEndpoint;
  }

  // Clones the HTTP request and attaches the Authorization: Bearer <token> header
  private addAuthHeader(req: HttpRequest<unknown>, token: string): HttpRequest<unknown> {
    return req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // Requests a fresh JWT token and retries the failed HTTP request exactly once
  private retryWithFreshToken(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    return this.jwtTokenService.refreshToken().pipe(
      switchMap((newToken) => {
        const retryReq = this.addAuthHeader(req, newToken);
        return next.handle(retryReq);
      })
    );
  }
}
