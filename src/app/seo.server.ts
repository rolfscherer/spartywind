import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly baseUrl = 'https://spartywind.com';

  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  private readonly availableLangs = ['de', 'en'];
  private readonly defaultLang = 'de';
  private readonly siteName = 'Spartywind';

  updateMeta(data: { title: string; description: string; image?: string; index?: boolean }) {
    this.title.setTitle(data.title);

    this.meta.updateTag({ name: 'description', content: data.description });
    this.meta.updateTag({ property: 'og:title', content: data.title });
    this.meta.updateTag({ property: 'og:description', content: data.description });

    // Zentrale Indexierbarkeits-Entscheidung:
    //  - explizit per `index: false` (App-/Auth-/Admin-Seiten), ODER
    //  - automatisch fuer alle `/ui/*`-Demoseiten (duenner, austauschbarer Inhalt).
    const indexable = data.index !== false && !this.isUiDemoPage();

    this.meta.updateTag({
      name: 'robots',
      content: indexable ? 'index, follow' : 'noindex, follow',
    });

    if (data.image) {
      this.meta.updateTag({ property: 'og:image', content: data.image });
    }

    this.setCanonical(!data.image);
    // hreflang nur fuer indexierbare Inhaltsseiten ausgeben.
    this.setHreflang(indexable);
    // Strukturierte Daten (JSON-LD) serverseitig in <head> setzen.
    this.setGlobalStructuredData();
    this.setBreadcrumb(indexable);
  }

  /** True, wenn die aktuelle Route eine /:lang/ui/...-Demoseite ist. */
  private isUiDemoPage(): boolean {
    const { lang, rest } = this.parsePath();
    return lang !== null && rest[0] === 'ui';
  }

  /**
   * Zerlegt den aktuellen Router-Pfad in (lang, restliche Segmente) und
   * normalisiert ihn (ohne Query/Hash, ohne trailing slash).
   */
  private parsePath(): { lang: string | null; rest: string[] } {
    const rawPath = this.router.url.split('?')[0].split('#')[0];
    const trimmed = rawPath.replace(/\/+$/, '');
    const segments = trimmed.split('/').filter((s) => s.length > 0);
    if (segments.length > 0 && this.availableLangs.includes(segments[0])) {
      return { lang: segments[0], rest: segments.slice(1) };
    }
    return { lang: null, rest: segments };
  }

  /**
   * Baut eine absolute URL fuer eine bestimmte Sprache nach einheitlicher
   * Slash-Strategie:
   *  - Sprach-Root (/de, /en) MIT trailing slash (passend zum Prerender/301).
   *  - Alle Unterseiten OHNE trailing slash.
   */
  private buildUrl(lang: string, rest: string[]): string {
    const path = rest.length === 0 ? `/${lang}/` : `/${lang}/${rest.join('/')}`;
    return `${this.baseUrl}${path}`;
  }

  setCanonical(setImage: boolean) {
    const { lang, rest } = this.parsePath();
    const url = lang
      ? this.buildUrl(lang, rest)
      : `${this.baseUrl}${this.router.url.split('?')[0].split('#')[0] || '/'}`;

    const link: HTMLLinkElement =
      this.document.querySelector('link[rel="canonical"]') || this.document.createElement('link');

    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', url);

    if (!this.document.head.contains(link)) {
      this.document.head.appendChild(link);
    }

    if (setImage) {
      this.meta.updateTag({ property: 'og:image', content: url });
    }
  }

  /**
   * Setzt rel="alternate" hreflang-Links fuer alle Sprachen plus x-default.
   * Vorhandene alternate-Links werden zuvor entfernt, damit beim Navigieren
   * keine veralteten/doppelten Eintraege zurueckbleiben.
   */
  setHreflang(enabled: boolean) {
    this.document
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((el: Element) => el.parentNode?.removeChild(el));

    if (!enabled) {
      return;
    }

    const { lang, rest } = this.parsePath();
    if (!lang) {
      return;
    }

    const head = this.document.head;
    const addAlternate = (hreflang: string, href: string) => {
      const link = this.document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', hreflang);
      link.setAttribute('href', href);
      head.appendChild(link);
    };

    for (const altLang of this.availableLangs) {
      addAlternate(altLang, this.buildUrl(altLang, rest));
    }
    addAlternate('x-default', this.buildUrl(this.defaultLang, rest));
  }

  /**
   * Schreibt (oder ersetzt) einen JSON-LD <script>-Block im <head>. Ueber das
   * `data-seo`-Attribut wird jeder Block eindeutig identifiziert, damit beim
   * Client-Navigieren keine Duplikate entstehen. `data === null` entfernt ihn.
   */
  private setJsonLd(id: string, data: object | null) {
    const selector = `script[type="application/ld+json"][data-seo="${id}"]`;
    const existing = this.document.querySelector(selector);
    if (existing) {
      existing.parentNode?.removeChild(existing);
    }
    if (!data) {
      return;
    }
    const script = this.document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('data-seo', id);
    script.textContent = JSON.stringify(data);
    this.document.head.appendChild(script);
  }

  /**
   * Globale strukturierte Daten: Organization + WebSite. Diese gelten
   * seitenuebergreifend und stehen damit im serverseitig gerenderten HTML.
   */
  private setGlobalStructuredData() {
    this.setJsonLd('organization', {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: this.siteName,
      url: `${this.baseUrl}/`,
      logo: `${this.baseUrl}/favicon.svg`,
    });
    this.setJsonLd('website', {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: this.siteName,
      url: `${this.baseUrl}/`,
      inLanguage: this.availableLangs,
    });
  }

  /**
   * BreadcrumbList aus dem aktuellen Pfad. Wird nur fuer indexierbare
   * Unterseiten gesetzt (nicht fuer den Sprach-Root und nicht fuer
   * noindex-Seiten) und sonst entfernt.
   */
  private setBreadcrumb(enabled: boolean) {
    const { lang, rest } = this.parsePath();
    if (!enabled || !lang || rest.length === 0) {
      this.setJsonLd('breadcrumb', null);
      return;
    }

    const itemListElement: object[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: this.buildUrl(lang, []),
      },
    ];

    const acc: string[] = [];
    rest.forEach((segment, index) => {
      acc.push(segment);
      itemListElement.push({
        '@type': 'ListItem',
        position: index + 2,
        name: this.humanize(segment),
        item: this.buildUrl(lang, [...acc]),
      });
    });

    this.setJsonLd('breadcrumb', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement,
    });
  }

  /** Macht aus einem URL-Segment einen lesbaren Namen: `angular-ssr` -> `Angular Ssr`. */
  private humanize(segment: string): string {
    return segment.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  }
}
