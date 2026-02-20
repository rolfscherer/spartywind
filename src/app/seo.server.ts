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

  updateMeta(data: { title: string; description: string; image?: string }) {
    this.title.setTitle(data.title);

    this.meta.updateTag({ name: 'description', content: data.description });
    this.meta.updateTag({ property: 'og:title', content: data.title });
    this.meta.updateTag({ property: 'og:description', content: data.description });

    if (data.image) {
      this.meta.updateTag({ property: 'og:image', content: data.image });
    }

    this.setCanonical(!data.image);
  }

  setCanonical(setImage: boolean) {
    // Kombiniert die Domain mit dem aktuellen Angular-Pfad
    const url = `${this.baseUrl}${this.router.url.split('?')[0]}`;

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
}
