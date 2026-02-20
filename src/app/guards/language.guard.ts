import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { DOCUMENT } from '@angular/common';

export const languageGuard: CanActivateFn = (route, state) => {
  const lang = route.paramMap.get('lang');
  const transloco = inject(TranslocoService);
  const router = inject(Router);
  const document = inject(DOCUMENT);
  const availableLangs = ['en', 'de'];

  // Check if lang is valid
  if (lang && availableLangs.includes(lang)) {
    transloco.setActiveLang(lang);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', lang);
    }
    return true;
  }

  // Determine target language
  let targetLang = 'de'; // Default

  try {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const savedLang = localStorage.getItem('preferred_lang');
      if (savedLang && availableLangs.includes(savedLang)) {
        targetLang = savedLang;
      } else {
        const browserLang = window.navigator.language.split('-')[0];
        if (browserLang && availableLangs.includes(browserLang)) {
          targetLang = browserLang;
        }
      }
    }
  } catch {
    // Fallback to default
  }

  // Construct target URL
  const url = state.url;
  const segments = url.split('/').filter((s) => s !== '');

  // If first segment is an invalid lang, replace it
  if (segments.length > 0 && segments[0].length === 2 && !availableLangs.includes(segments[0])) {
    segments[0] = targetLang;
  } else if (segments.length === 0 || !availableLangs.includes(segments[0])) {
    // If no lang prefix, add it
    segments.unshift(targetLang);
  }

  const targetUrl = `/${segments.join('/')}`;

  // Avoid infinite redirect if already at target
  if (url === targetUrl) {
    transloco.setActiveLang(targetLang);
    return true;
  }

  return router.createUrlTree([targetUrl]);
};
