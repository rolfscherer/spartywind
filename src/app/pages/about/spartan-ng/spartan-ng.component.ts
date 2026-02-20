import { Component, inject } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideGithub } from '@ng-icons/lucide';
import { SeoService } from '../../../seo.server';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-about-spartan-ng',
  standalone: true,
  imports: [HlmButton, NgIcon, TranslocoPipe],
  providers: [provideIcons({ lucideGithub })],
  template: `
    <div class="p-8 max-w-4xl mx-auto space-y-8">
      <!-- Header -->
      <div class="space-y-4">
        <h1 class="text-4xl font-extrabold tracking-tight lg:text-5xl dark:text-white">
          {{ 'about.spartan.title' | transloco }}
        </h1>
        <p class="text-xl text-muted-foreground">
          {{ 'about.spartan.subtitle' | transloco }}
        </p>
      </div>

      <!-- Philosophy -->
      <section class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight dark:text-gray-100">
          {{ 'about.spartan.philosophy.title' | transloco }}
        </h2>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.spartan.philosophy.p1' | transloco"
        ></p>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.spartan.philosophy.p2' | transloco"
        ></p>
      </section>

      <!-- Accessibility -->
      <section class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight dark:text-gray-100">
          {{ 'about.spartan.a11y.title' | transloco }}
        </h2>
        <p class="leading-7 text-gray-700 dark:text-gray-300">
          {{ 'about.spartan.a11y.description' | transloco }}
        </p>
      </section>

      <!-- Community -->
      <section class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight dark:text-gray-100">
          {{ 'about.spartan.community.title' | transloco }}
        </h2>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.spartan.community.description' | transloco"
        ></p>
      </section>

      <!-- Action -->
      <div class="pt-4 flex gap-4">
        <a hlmBtn href="https://www.spartan.ng" target="_blank" rel="noopener noreferrer">
          {{ 'about.spartan.actions.website' | transloco }}
        </a>
        <a
          hlmBtn
          variant="outline"
          href="https://github.com/goetzrobin/spartan"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ng-icon name="lucideGithub" class="mr-2 h-4 w-4" />
          {{ 'about.spartan.actions.github' | transloco }}
        </a>
      </div>
    </div>
  `,
})
export class SpartanNgComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.sidebar.spartanNg') + ' – Spartywind',
        description: this.transloco.translate('about.spartan.subtitle'),
      });
    });
  }
}
