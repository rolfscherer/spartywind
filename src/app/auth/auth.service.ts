import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { User, AuthResponse, UserInfo } from '../models/user.model';
import { TranslocoService } from '@jsverse/transloco';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly _router = inject(Router);
  private readonly _platformId = inject(PLATFORM_ID);
  private readonly _http = inject(HttpClient);
  private readonly _jwtHelper = inject(JwtHelperService);
  private readonly _transloco = inject(TranslocoService);

  readonly currentUser = signal<User | null>(null);
  readonly isLoggedIn = computed(() => {
    const user = this.currentUser();
    if (!user) return false;

    if (isPlatformBrowser(this._platformId)) {
      const token = localStorage.getItem('access_token');
      return token ? !this._jwtHelper.isTokenExpired(token) : false;
    }
    return true;
  });

  constructor() {
    if (isPlatformBrowser(this._platformId)) {
      const accessToken = localStorage.getItem('access_token');
      if (accessToken && !this._jwtHelper.isTokenExpired(accessToken)) {
        this._decodeAndSetUser(accessToken);
      } else if (accessToken) {
        // Token exists but is expired, clear user but we might still have a refresh token
        this.currentUser.set(null);
      }
    }
  }

  login(email: string, password: string, keepLoggedIn?: boolean): Observable<boolean> {
    return this._http.post<AuthResponse>('/api/login', { email, password, keepLoggedIn }).pipe(
      tap((response) => {
        if (isPlatformBrowser(this._platformId)) {
          localStorage.setItem('access_token', response.access_token);
          localStorage.setItem('refresh_token', response.refresh_token);
        }
        this._decodeAndSetUser(response.access_token);
      }),
      map(() => true),
      catchError(() => {
        this.logout();
        return of(false);
      }),
    );
  }

  logout() {
    if (isPlatformBrowser(this._platformId)) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    }
    this.currentUser.set(null);
    const activeLang = this._transloco.getActiveLang();
    this._router.navigate(['/', activeLang, 'login']);
  }

  refreshToken(): Observable<boolean> {
    if (!isPlatformBrowser(this._platformId)) return of(false);

    const refreshToken = localStorage.getItem('refresh_token');
    if (!refreshToken) {
      this.logout();
      return of(false);
    }

    return this._http
      .post<AuthResponse>(
        '/api/refresh',
        {},
        {
          headers: { Authorization: `Bearer ${refreshToken}` },
        },
      )
      .pipe(
        tap((response) => {
          if (isPlatformBrowser(this._platformId)) {
            localStorage.setItem('access_token', response.access_token);
            if (response.refresh_token) {
              localStorage.setItem('refresh_token', response.refresh_token);
            }
          }
          this._decodeAndSetUser(response.access_token);
        }),
        map(() => true),
        catchError(() => {
          this.logout();
          return of(false);
        }),
      );
  }

  private _decodeAndSetUser(token: string) {
    try {
      const decoded = this._jwtHelper.decodeToken(token);
      if (decoded) {
        this.currentUser.set({
          email: decoded.sub,
          roles: decoded.roles || [],
          // We don't have firstName/lastName in the token, they come from /me
        });
      }
    } catch (error) {
      console.error('Failed to decode JWT, logging out.', error);
      this.logout();
    }
  }

  getUserInfo(): Observable<UserInfo> {
    return this._http.get<UserInfo>('/api/me').pipe(
      tap((user) => {
        this.currentUser.set({
          email: user.email,
          roles: user.roles,
          firstName: user.firstName,
          lastName: user.lastName,
        });
      }),
    );
  }

  updateProfile(userData: Partial<User>): Observable<User> {
    return this._http.put<User>('/api/me', userData).pipe(
      tap((user) => {
        this.currentUser.set({
          email: user.email,
          roles: user.roles,
          firstName: user.firstName,
          lastName: user.lastName,
        });
      }),
    );
  }

  changePassword(currentPassword: string, newPassword: string): Observable<{ message: string }> {
    return this._http.put<{ message: string }>('/api/me/password', {
      currentPassword,
      newPassword,
    });
  }
}
