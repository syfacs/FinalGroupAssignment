import { Injectable } from '@angular/core';
import { HttpBackend, HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class JwtTokenService {
  // Separate HttpClient that bypasses interceptors so requesting a token never loops infinitely
  private rawHttp: HttpClient;

  // In-memory cache of the current app-level JWT token
  private cachedToken: string | null = null;

  // Initializes rawHttp using HttpBackend so token requests skip JwtInterceptor
  constructor(httpBackend: HttpBackend) {
    this.rawHttp = new HttpClient(httpBackend);
  }

  // Returns the cached JWT token, or requests a new one from the API if not cached yet
  getToken(): Observable<string> {
    if (this.cachedToken) {
      return of(this.cachedToken);
    }
    return this.fetchNewToken();
  }

  // Clears the old token and requests a brand-new token (used after a 401 Unauthorized error)
  refreshToken(): Observable<string> {
    this.clearToken();
    return this.fetchNewToken();
  }

  // Removes the cached JWT token from memory
  clearToken(): void {
    this.cachedToken = null;
  }

  // Calls POST /api/JWTToken/Post with UserName and Password as query parameters and caches the token
  private fetchNewToken(): Observable<string> {
    const url = `${environment.apiBaseUrl}/api/JWTToken/Post`;
    const params = new HttpParams()
      .set('UserName', environment.apiUserName)
      .set('Password', environment.apiPassword);

    return this.rawHttp.post(url, null, { params, responseType: 'text' }).pipe(
      map((rawText) => this.extractToken(rawText)),
      tap((token) => {
        // Reject empty or "No Token" responses so we never cache an invalid token
        if (!token || token.toLowerCase() === 'no token') {
          throw new Error(
            'Could not get API JWT token. Check apiUserName and apiPassword in environment.local.ts.'
          );
        }
        this.cachedToken = token;
      })
    );
  }

  // Extracts the clean JWT string from the API response (e.g. { "SuccessToken": "..." })
  private extractToken(rawText: string): string {
    const trimmed = rawText.trim();

    try {
      const parsed = JSON.parse(trimmed);
      if (typeof parsed === 'string') {
        return parsed;
      }
      if (parsed && typeof parsed === 'object') {
        return (
          parsed.SuccessToken ||
          parsed.successToken ||
          parsed.token ||
          parsed.Token ||
          parsed.accessToken ||
          parsed.jwt ||
          ''
        );
      }
    } catch {
      // Response was already a plain JWT string, not JSON
    }

    return trimmed.replace(/^"|"$/g, '');
  }
}
