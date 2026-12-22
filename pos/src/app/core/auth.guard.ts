import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PosStateService } from './pos-state.service';

export const authGuard: CanActivateFn = () => {
  const posState = inject(PosStateService);
  const router = inject(Router);
  return posState.isAuthenticated ? true : router.createUrlTree(['/login']);
};
