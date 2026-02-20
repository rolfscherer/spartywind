import { Component, inject } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideGithub } from '@ng-icons/lucide';
import { SeoService } from '../../../seo.server';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-about-angular',
  standalone: true,
  imports: [HlmButton, NgIcon, TranslocoPipe],
  providers: [provideIcons({ lucideGithub })],
  template: `
    <div class="p-8 max-w-4xl mx-auto space-y-8">
      <!-- Header -->
      <div class="space-y-4">
        <h1 class="text-4xl font-extrabold tracking-tight lg:text-5xl dark:text-white">
          {{ 'about.angular.title' | transloco }}
        </h1>
        <p class="text-xl text-muted-foreground">
          {{ 'about.angular.subtitle' | transloco }}
        </p>
      </div>

      <!-- History -->
      <section class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight dark:text-gray-100">
          {{ 'about.angular.history.title' | transloco }}
        </h2>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.angular.history.p1' | transloco"
        ></p>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.angular.history.p2' | transloco"
        ></p>
      </section>

      <!-- Key Concepts -->
      <section class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight dark:text-gray-100">
          {{ 'about.angular.concepts.title' | transloco }}
        </h2>
        <ul class="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
          <li [innerHTML]="'about.angular.concepts.component' | transloco"></li>
          <li [innerHTML]="'about.angular.concepts.di' | transloco"></li>
          <li [innerHTML]="'about.angular.concepts.signals' | transloco"></li>
          <li [innerHTML]="'about.angular.concepts.rxjs' | transloco"></li>
        </ul>
      </section>

      <!-- Use Cases -->
      <section class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight dark:text-gray-100">
          {{ 'about.angular.why.title' | transloco }}
        </h2>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.angular.why.description' | transloco"
        ></p>
      </section>

      <!-- Action -->
      <div class="pt-4 flex gap-4">
        <a hlmBtn href="https://angular.dev" target="_blank" rel="noopener noreferrer">
          {{ 'about.angular.actions.website' | transloco }}
        </a>
        <a
          hlmBtn
          variant="outline"
          href="https://github.com/angular/angular"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ng-icon name="lucideGithub" class="mr-2 h-4 w-4" />
          {{ 'about.angular.actions.github' | transloco }}
        </a>
      </div>
    </div>
  `,
})
export class AngularComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.sidebar.angular') + ' – Spartywind',
        description: this.transloco.translate('about.angular.subtitle'),
      });
    });
  }
}
