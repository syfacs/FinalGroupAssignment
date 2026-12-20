import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, finalize, map, of, shareReplay, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { JwtTokenResponse, PosApiError } from '../models/pos.models';
import { looksLikeFailureText, parseJsonOrTextError } from './pos-utils';

@Injectable({ providedIn: 'root' })
export class JwtTokenService {
  private readonly http = inject(HttpClient);
  private cachedToken: string | null = null;
  private inFlight$: Observable<string> | null = null;

  getToken(forceRefresh = false): Observable<string> {
    if (!forceRefresh && this.cachedToken) {
      return of(this.cachedToken);
    }

    if (this.inFlight$) {
      return this.inFlight$;
    }

    const userName = environment.jwtUserName?.trim() ?? '';
    const password = environment.jwtPassword?.trim() ?? '';
    if (!userName || !password) {
      return throwError(
        () =>
          new PosApiError(
            'API JWT credentials are missing. Configure src/environments/environment.local.ts and run npm run start:local.'
          )
      );
    }

    const baseUrl = environment.apiBaseUrl.replace(/\/+$/, '');
    const params = new HttpParams().set('UserName', userName).set('Password', password);

    const request$ = this.http
      .post(`${baseUrl}/api/JWTToken/Post`, null, {
        params,
        responseType: 'text',
      })
      .pipe(
        map((rawBody) => {
          const token = this.extractToken(rawBody);
          this.cachedToken = token;
          return token;
        }),
        catchError((error: unknown) => {
          this.cachedToken = null;
          if (error instanceof PosApiError) {
            return throwError(() => error);
          }
          if (error instanceof HttpErrorResponse) {
            const detail =
              typeof error.error === 'string'
                ? parseJsonOrTextError(error.error, 'Unable to obtain API access token.')
                : 'Unable to obtain API access token.';
            return throwError(() => new PosApiError(detail, error.status));
          }
          return throwError(() => new PosApiError('Unable to obtain API access token.'));
        }),
        finalize(() => {
          this.inFlight$ = null;
        }),
        shareReplay({ bufferSize: 1, refCount: false })
      );

    this.inFlight$ = request$;
    return request$;
  }

  clearToken(): void {
    this.cachedToken = null;
  }

  private extractToken(rawBody: string): string {
    const trimmed = rawBody?.trim() ?? '';
    if (!trimmed) {
      throw new PosApiError('API JWT endpoint returned an empty response.');
    }

    try {
      const parsed = JSON.parse(trimmed) as JwtTokenResponse;
      const token = parsed.SuccessToken ?? parsed.successToken ?? '';
      if (token.trim()) {
        return token.trim();
      }
      throw new PosApiError('API JWT response did not include SuccessToken.');
    } catch (error) {
      if (error instanceof PosApiError) {
        throw error;
      }
      const message = looksLikeFailureText(trimmed)
        ? trimmed
        : 'Unable to parse API JWT response.';
      throw new PosApiError(message, 200);
    }
  }
}
