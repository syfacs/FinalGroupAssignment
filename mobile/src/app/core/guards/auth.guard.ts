import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  // Injects AuthService to check login state and Router to redirect unauthenticated users
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  // Allows access to protected routes only when logged in; otherwise redirects to /login
  canActivate(): boolean | UrlTree {
    if (this.authService.isLoggedIn()) {
      return true;
    }
    return this.router.createUrlTree(['/login']);
  }
}
