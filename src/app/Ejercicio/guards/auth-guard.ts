import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../servicies/auth.service';
import { inject } from '@angular/core';

function createAuthGuard(redirectIfAuthenticated: boolean, redirectTo: string): CanActivateFn {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const isAuthenticated = authService.isAuthenticated();
    if (isAuthenticated === redirectIfAuthenticated) {
      return router.navigate([redirectTo]);
    }
    return true;
  };
}

export const AuthGuard: CanActivateFn = createAuthGuard(false, '/login');

export const AuthenticatedGuard: CanActivateFn = createAuthGuard(true, '/Inicio');
