import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from './auth.service';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Observable, switchMap, catchError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> => {
  const authService = inject(AuthService);
  const jwtHelper = inject(JwtHelperService);
  const platformId = inject(PLATFORM_ID);

  // Wir führen diese Logik nur im Browser aus
  if (!isPlatformBrowser(platformId)) {
    return next(req);
  }

  // Wir überspringen Login und Refresh Endpunkte, um Endlosschleifen zu vermeiden
  if (req.url.includes('/api/login') || req.url.includes('/api/refresh')) {
    return next(req);
  }

  const accessToken = localStorage.getItem('access_token');

  // Wenn kein Token vorhanden ist oder er nicht abgelaufen ist, einfach weitermachen
  if (accessToken && jwtHelper.isTokenExpired(accessToken)) {
    const refreshToken = localStorage.getItem('refresh_token');
    if (refreshToken) {
      return authService.refreshToken().pipe(
        switchMap((success) => {
          if (success) {
            // Nach erfolgreichem Refresh hat AuthService den neuen Token im LocalStorage gespeichert.
            // Wir klonen die ursprüngliche Anfrage mit dem neuen Token.
            const newAccessToken = localStorage.getItem('access_token');
            const clonedReq = req.clone({
              setHeaders: {
                Authorization: `Bearer ${newAccessToken}`,
              },
            });
            return next(clonedReq);
          }
          // Wenn Refresh fehlschlägt, setzen wir die Anfrage normal fort (sie wird wahrscheinlich 401 liefern)
          return next(req);
        }),
        catchError(() => {
          authService.logout();
          return next(req);
        }),
      );
    }
  }

  return next(req);
};
