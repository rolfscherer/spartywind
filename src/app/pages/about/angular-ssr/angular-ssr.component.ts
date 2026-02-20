import { Component, inject } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideGithub } from '@ng-icons/lucide';
import { SeoService } from '../../../seo.server';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-about-angular-ssr',
  standalone: true,
  imports: [HlmButton, NgIcon, TranslocoPipe],
  providers: [provideIcons({ lucideGithub })],
  template: `
    <div class="p-8 max-w-4xl mx-auto space-y-8">
      <!-- Header -->
      <div class="space-y-4">
        <h1 class="text-4xl font-extrabold tracking-tight lg:text-5xl dark:text-white">
          {{ 'about.ssr.title' | transloco }}
        </h1>
        <p class="text-xl text-muted-foreground">
          {{ 'about.ssr.subtitle' | transloco }}
        </p>
      </div>

      <!-- What is SSR? -->
      <section class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight dark:text-gray-100">
          {{ 'about.ssr.what.title' | transloco }}
        </h2>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.ssr.what.p1' | transloco"
        ></p>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.ssr.what.p2' | transloco"
        ></p>
      </section>

      <!-- Hydration -->
      <section class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight dark:text-gray-100">
          {{ 'about.ssr.hydration.title' | transloco }}
        </h2>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.ssr.hydration.description' | transloco"
        ></p>
      </section>

      <!-- SSG -->
      <section class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight dark:text-gray-100">
          {{ 'about.ssr.ssg.title' | transloco }}
        </h2>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.ssr.ssg.description' | transloco"
        ></p>
      </section>

      <!-- Action -->
      <div class="pt-4 flex gap-4">
        <a hlmBtn href="https://angular.dev/guide/ssr" target="_blank" rel="noopener noreferrer">
          {{ 'about.ssr.actions.learnMore' | transloco }}
        </a>
        <a
          hlmBtn
          variant="outline"
          href="https://github.com/angular/angular"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ng-icon name="lucideGithub" class="mr-2 h-4 w-4" />
          {{ 'about.ssr.actions.github' | transloco }}
        </a>
      </div>
    </div>
  `,
})
export class AngularSsrComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.sidebar.angularSsr') + ' – Spartywind',
        description: this.transloco.translate('about.ssr.subtitle'),
      });
    });
  }
}
