import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { toSignal } from '@angular/core/rxjs-interop';
import { HlmButton } from '@spartan-ng/helm/button';
import { DOCUMENT } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-language-picker',
  standalone: true,
  imports: [HlmButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div role="group" aria-label="Language selector" class="inline-flex items-center gap-1">
      <button
        hlmBtn
        [variant]="currentLang() === 'en' ? 'default' : 'outline'"
        size="sm"
        type="button"
        class="min-w-10"
        [attr.aria-pressed]="currentLang() === 'en'"
        (click)="setLang('en')"
      >
        EN
      </button>
      <button
        hlmBtn
        [variant]="currentLang() === 'de' ? 'default' : 'outline'"
        size="sm"
        type="button"
        class="min-w-10"
        [attr.aria-pressed]="currentLang() === 'de'"
        (click)="setLang('de')"
      >
        DE
      </button>
    </div>
  `,
})
export class LanguagePickerComponent {
  private readonly transloco = inject(TranslocoService);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  private readonly _lang$ = this.transloco.langChanges$; // observable of active lang
  readonly currentLang = toSignal(this._lang$, { initialValue: this.transloco.getActiveLang() });

  setLang(lang: 'de' | 'en'): void {
    if (this.currentLang() === lang) return;

    this.transloco.setActiveLang(lang);
    this.document.documentElement.setAttribute('lang', lang);

    try {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.setItem('preferred_lang', lang);
      }
    } catch {
      // ignore storage errors (SSR or privacy mode)
    }

    // Update URL to reflect the new language
    const currentUrl = this.router.url;
    const segments = currentUrl.split('/').filter((s) => s !== '');

    if (segments.length > 0 && ['de', 'en'].includes(segments[0])) {
      segments[0] = lang;
      this.router.navigateByUrl(`/${segments.join('/')}`);
    } else {
      // If we're at root or somehow without prefix, just go to root of that lang
      this.router.navigateByUrl(`/${lang}`);
    }
  }
}
