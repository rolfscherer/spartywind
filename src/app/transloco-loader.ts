import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  getTranslation(lang: string) {
    const baseUrl = isPlatformBrowser(this.platformId) ? '' : environment.baseUrl;
    return this.http.get<Translation>(`${baseUrl}/assets/i18n/${lang}.json`);
  }
}
