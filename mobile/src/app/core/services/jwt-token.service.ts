import { Injectable } from '@angular/core';
import { HttpBackend, HttpClient, HttpParams } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class JwtTokenService {
  // Separate HttpClient that skips interceptors so requesting a token never loops
  private rawHttp: HttpClient;

  // Stores the current app JWT token in memory
  private cachedToken: string | null = null;

  // Sets up rawHttp using HttpBackend so token calls bypass JwtInterceptor
  constructor(httpBackend: HttpBackend) {
    this.rawHttp = new HttpClient(httpBackend);
  }

  // Returns the cached JWT token, or requests a new one if we do not have one yet
  async getToken(): Promise<string> {
    if (this.cachedToken) {
      return this.cachedToken;
    }
    return await this.fetchNewToken();
  }

  // Clears the old token and requests a fresh one (called after a 401 error)
  async refreshToken(): Promise<string> {
    this.clearToken();
    return await this.fetchNewToken();
  }

  // Deletes the saved token from memory
  clearToken(): void {
    this.cachedToken = null;
  }

  // Calls POST /api/JWTToken/Post with UserName and Password query params and caches the token
  private async fetchNewToken(): Promise<string> {
    const url = `${environment.apiBaseUrl}/api/JWTToken/Post`;
    const params = new HttpParams()
      .set('UserName', environment.apiUserName)
      .set('Password', environment.apiPassword);

    const rawText = await firstValueFrom(
      this.rawHttp.post(url, null, { params, responseType: 'text' })
    );

    const token = this.extractToken(rawText);
    if (!token || token.toLowerCase() === 'no token') {
      throw new Error(
        'Could not get API JWT token. Check apiUserName and apiPassword in environment.local.ts.'
      );
    }

    this.cachedToken = token;
    return token;
  }

  // Reads the token string from the API response (e.g. { "SuccessToken": "..." })
  private extractToken(rawText: string): string {
    const trimmed = rawText.trim();

    try {
      const parsed = JSON.parse(trimmed);
      if (typeof parsed === 'string') {
        return parsed;
      }
      if (parsed && typeof parsed === 'object') {
        return parsed.SuccessToken || parsed.token || parsed.Token || '';
      }
    } catch {
      // Response was already a plain text token, not JSON
    }

    return trimmed.replace(/^"|"$/g, '');
  }
}
