import { inject, NgModule } from '@angular/core';
import { CanActivateFn, PreloadAllModules, Router, RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { PosStateService } from './core/pos-state.service';

const redirectIfAuthenticatedGuard: CanActivateFn = () => {
  const posState = inject(PosStateService);
  const router = inject(Router);
  return posState.isAuthenticated ? router.createUrlTree(['/find']) : true;
};

const requireCustomerGuard: CanActivateFn = () => {
  const posState = inject(PosStateService);
  const router = inject(Router);
  return posState.selectedCustomer ? true : router.createUrlTree(['/find']);
};

const routes: Routes = [
  {
    path: '',
    redirectTo: 'find',
    pathMatch: 'full',
  },
  {
    path: 'login',
    canActivate: [redirectIfAuthenticatedGuard],
    loadChildren: () => import('./pages/login/login.module').then((m) => m.LoginPageModule),
  },
  {
    path: 'find',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/find/find.module').then((m) => m.FindPageModule),
  },
  {
    path: 'member',
    canActivate: [authGuard, requireCustomerGuard],
    loadChildren: () => import('./pages/member/member.module').then((m) => m.MemberPageModule),
  },
  {
    path: '**',
    redirectTo: 'find',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
