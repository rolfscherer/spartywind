import { Component, inject } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideGithub } from '@ng-icons/lucide';
import { SeoService } from '../../../seo.server';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-about-tailwind',
  standalone: true,
  imports: [HlmButton, NgIcon, TranslocoPipe],
  providers: [provideIcons({ lucideGithub })],
  template: `
    <div class="p-8 max-w-4xl mx-auto space-y-8">
      <!-- Header -->
      <div class="space-y-4">
        <h1 class="text-4xl font-extrabold tracking-tight lg:text-5xl dark:text-white">
          {{ 'about.tailwind.title' | transloco }}
        </h1>
        <p class="text-xl text-muted-foreground">
          {{ 'about.tailwind.subtitle' | transloco }}
        </p>
      </div>

      <!-- Philosophy -->
      <section class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight dark:text-gray-100">
          {{ 'about.tailwind.philosophy.title' | transloco }}
        </h2>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.tailwind.philosophy.p1' | transloco"
        ></p>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.tailwind.philosophy.p2' | transloco"
        ></p>
      </section>

      <!-- JIT Engine -->
      <section class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight dark:text-gray-100">
          {{ 'about.tailwind.jit.title' | transloco }}
        </h2>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.tailwind.jit.description' | transloco"
        ></p>
      </section>

      <!-- Success Stories -->
      <section class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight dark:text-gray-100">
          {{ 'about.tailwind.industry.title' | transloco }}
        </h2>
        <p
          class="leading-7 text-gray-700 dark:text-gray-300"
          [innerHTML]="'about.tailwind.industry.description' | transloco"
        ></p>
      </section>

      <!-- Action -->
      <div class="pt-4 flex gap-4">
        <a hlmBtn href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer">
          {{ 'about.tailwind.actions.website' | transloco }}
        </a>
        <a
          hlmBtn
          variant="outline"
          href="https://github.com/tailwindlabs/tailwindcss"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ng-icon name="lucideGithub" class="mr-2 h-4 w-4" />
          {{ 'about.tailwind.actions.github' | transloco }}
        </a>
      </div>
    </div>
  `,
})
export class TailwindComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.sidebar.tailwind') + ' – Spartywind',
        description: this.transloco.translate('about.tailwind.subtitle'),
      });
    });
  }
}
