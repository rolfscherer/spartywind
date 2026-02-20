import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
  isDevMode,
  APP_INITIALIZER,
  inject,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideBrnCalendarI18n } from '@spartan-ng/brain/calendar';
import { JwtModule } from '@auth0/angular-jwt';
import { routes } from './app.routes';
import {
  provideHttpClient,
  withInterceptors,
  withInterceptorsFromDi,
  withFetch,
} from '@angular/common/http';
import { authInterceptor } from './auth/auth.interceptor';
import { TranslocoHttpLoader } from './transloco-loader';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { IMAGE_CONFIG, DOCUMENT } from '@angular/common';

export function tokenGetter() {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    return localStorage.getItem('access_token');
  }
  return null;
}

export function getDefaultLang() {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    return localStorage.getItem('preferred_lang') || 'de';
  }
  return 'de';
}

export const appConfig: ApplicationConfig = {
  providers: [
    {
      provide: IMAGE_CONFIG,
      useValue: {
        disableImageSizeWarning: true,
        disableImageLazyLoadWarning: true,
      },
    },
    provideHttpClient(withInterceptorsFromDi(), withInterceptors([authInterceptor]), withFetch()),
    importProvidersFrom(
      JwtModule.forRoot({
        config: {
          tokenGetter: tokenGetter,
          allowedDomains: ['spartywind.com', 'localhost:4200', 'localhost:4000'], // Token automatisch für diese Domain mitsenden
          disallowedRoutes: ['/api/login'], // Kein Token für Login-Request
        },
      }),
    ),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideBrnCalendarI18n({
      formatWeekdayName: (i) => ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][i],
      formatHeader: (m, y) =>
        new Date(y, m).toLocaleDateString('de-DE', {
          month: 'long',
          year: 'numeric',
        }),
      labelPrevious: () => 'Vorheriger Monat',
      labelNext: () => 'Nächster Monat',
      labelWeekday: (i) =>
        ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][i],
      firstDayOfWeek: () => 1,
      formatYear: (y) => y.toString(),
      formatMonth: (m) => new Date(2000, m).toLocaleDateString('de-DE', { month: 'long' }),
      months: () =>
        Array.from({ length: 12 }, (_, i) =>
          new Date(2000, i).toLocaleDateString('de-DE', { month: 'long' }),
        ) as [
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
          string,
        ],
      years: (min, max) => {
        const start = min ?? 1900;
        const end = max ?? 2100;
        return Array.from({ length: end - start + 1 }, (_, i) => start + i);
      },
    }),
    provideTransloco({
      config: {
        availableLangs: ['de', 'en'],
        defaultLang: getDefaultLang(),
        fallbackLang: 'de',
        // Remove this option if your application doesn't support changing language in runtime.
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: TranslocoHttpLoader,
    }),
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: () => {
        const document = inject(DOCUMENT);
        const transloco = inject(TranslocoService);
        return () => {
          const lang = transloco.getActiveLang();
          document.documentElement.setAttribute('lang', lang);
        };
      },
    },
    provideClientHydration(withEventReplay()),
  ],
};
