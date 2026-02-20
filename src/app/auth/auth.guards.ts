import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { map } from 'rxjs';
import { TranslocoService } from '@jsverse/transloco';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const transloco = inject(TranslocoService);
  const lang = transloco.getActiveLang();

  if (authService.isLoggedIn()) {
    return true;
  }

  // Falls nicht eingeloggt, prüfen ob ein Refresh-Token existiert
  const platformId = inject(PLATFORM_ID);
  const hasRefreshToken = isPlatformBrowser(platformId) && !!localStorage.getItem('refresh_token');
  if (hasRefreshToken) {
    return authService.refreshToken().pipe(
      map((success) => {
        if (success) {
          return true;
        }
        return router.parseUrl(`/${lang}/login`);
      }),
    );
  }

  // Redirect to the login page
  return router.parseUrl(`/${lang}/login`);
};

export const roleGuard = (role: 'admin' | 'user'): CanActivateFn => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const transloco = inject(TranslocoService);
    const lang = transloco.getActiveLang();

    // Hilfsfunktion zur Rollenprüfung
    const checkRole = () => {
      const currentUser = authService.currentUser();
      if (authService.isLoggedIn() && currentUser?.roles?.includes(role)) {
        return true;
      }
      return router.parseUrl(`/${lang}/dashboard`);
    };

    if (authService.isLoggedIn()) {
      return checkRole();
    }

    // Falls nicht eingeloggt, prüfen ob Refresh möglich
    const platformId = inject(PLATFORM_ID);
    const hasRefreshToken =
      isPlatformBrowser(platformId) && !!localStorage.getItem('refresh_token');
    if (hasRefreshToken) {
      return authService.refreshToken().pipe(
        map((success) => {
          if (success) {
            return checkRole();
          }
          return router.parseUrl(`/${lang}/login`);
        }),
      );
    }

    return router.parseUrl(`/${lang}/login`);
  };
};
