import { Injectable } from '@angular/core';
import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { from, lastValueFrom, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { JwtTokenService } from '../services/jwt-token.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  // Injects JwtTokenService so we can get and refresh the app JWT token
  constructor(private jwtTokenService: JwtTokenService) {}

  // Intercepts every outgoing HTTP request; only adds JWT auth for our Loyalty API
  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (!this.isLoyaltyApiRequest(req.url)) {
      return next.handle(req);
    }

    return from(this.sendWithToken(req, next));
  }

  // Attaches Bearer token, sends the request, and retries once with a fresh token on 401
  private async sendWithToken(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Promise<HttpEvent<unknown>> {
    const token = await this.jwtTokenService.getToken();

    try {
      const authReq = this.addAuthHeader(req, token);
      return await lastValueFrom(next.handle(authReq));
    } catch (error: unknown) {
      // Retry once on 401 (or status 0, which browsers report when a 401 lacks CORS headers)
      if (
        error instanceof HttpErrorResponse &&
        (error.status === 401 || (error.status === 0 && !this.isRedeemRequest(req.url)))
      ) {
        const newToken = await this.jwtTokenService.refreshToken();
        const retryReq = this.addAuthHeader(req, newToken);
        return await lastValueFrom(next.handle(retryReq));
      }

      throw error;
    }
  }

  // These requests spend points. If the network drops we cannot know whether the API already did
  // the work, so they are never sent a second time.
  private isRedeemRequest(url: string): boolean {
    return url.endsWith('/ScanReward') || url.endsWith('/AssignPoint');
  }

  // Checks if the URL points to our Loyalty API and skips the token endpoint itself
  private isLoyaltyApiRequest(url: string): boolean {
    const isOurApi = url.startsWith(environment.apiBaseUrl);
    const isTokenEndpoint = url.toLowerCase().includes('/api/jwttoken/post');
    return isOurApi && !isTokenEndpoint;
  }

  // Clones the request and adds the Authorization: Bearer <token> header
  private addAuthHeader(req: HttpRequest<unknown>, token: string): HttpRequest<unknown> {
    return req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
}
