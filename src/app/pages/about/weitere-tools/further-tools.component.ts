import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideGithub, lucideExternalLink } from '@ng-icons/lucide';
import { SeoService } from '../../../seo.server';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-about-weitere-tools',
  // standalone defaults apply in Angular v21+
  imports: [HlmButton, NgIcon, TranslocoPipe],
  providers: [provideIcons({ lucideGithub, lucideExternalLink })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-8 max-w-4xl mx-auto space-y-10">
      <!-- Header -->
      <header class="space-y-3">
        <h1 class="text-4xl font-extrabold tracking-tight lg:text-5xl dark:text-white">
          {{ 'about.furtherTools.title' | transloco }}
        </h1>
        <p class="text-lg text-muted-foreground">
          {{ 'about.furtherTools.subtitle' | transloco }}
        </p>
      </header>

      <!-- Tools Grid -->
      <section class="grid gap-6 md:grid-cols-3">
        <!-- ESLint -->
        <article class="rounded-lg border bg-background p-6 shadow-sm">
          <h2 class="text-xl font-semibold mb-2">
            {{ 'about.furtherTools.eslint.title' | transloco }}
          </h2>
          <p class="text-sm text-muted-foreground mb-4">
            {{ 'about.furtherTools.eslint.description' | transloco }}
          </p>
          <ul class="list-disc list-inside text-sm text-foreground space-y-1 mb-4">
            <li>{{ 'about.furtherTools.eslint.point1' | transloco }}</li>
            <li>{{ 'about.furtherTools.eslint.point2' | transloco }}</li>
            <li>{{ 'about.furtherTools.eslint.point3' | transloco }}</li>
          </ul>
          <div class="flex gap-3 pt-1">
            <a
              hlmBtn
              variant="ghost"
              href="https://eslint.org/"
              target="_blank"
              rel="noopener noreferrer"
              [aria-label]="'about.furtherTools.eslint.website' | transloco"
            >
              <ng-icon name="lucideExternalLink" class="mr-2 h-4 w-4" />
              {{ 'about.furtherTools.eslint.website' | transloco }}
            </a>
            <a
              hlmBtn
              variant="outline"
              href="https://github.com/eslint/eslint"
              target="_blank"
              rel="noopener noreferrer"
              [aria-label]="'about.furtherTools.eslint.github' | transloco"
            >
              <ng-icon name="lucideGithub" class="mr-2 h-4 w-4" />
              {{ 'about.furtherTools.eslint.github' | transloco }}
            </a>
          </div>
        </article>

        <!-- Prettier -->
        <article class="rounded-lg border bg-background p-6 shadow-sm">
          <h2 class="text-xl font-semibold mb-2">
            {{ 'about.furtherTools.prettier.title' | transloco }}
          </h2>
          <p class="text-sm text-muted-foreground mb-4">
            {{ 'about.furtherTools.prettier.description' | transloco }}
          </p>
          <ul class="list-disc list-inside text-sm text-foreground space-y-1 mb-4">
            <li>{{ 'about.furtherTools.prettier.point1' | transloco }}</li>
            <li>{{ 'about.furtherTools.prettier.point2' | transloco }}</li>
            <li>{{ 'about.furtherTools.prettier.point3' | transloco }}</li>
          </ul>
          <div class="flex gap-3 pt-1">
            <a
              hlmBtn
              variant="ghost"
              href="https://prettier.io/"
              target="_blank"
              rel="noopener noreferrer"
              [aria-label]="'about.furtherTools.prettier.website' | transloco"
            >
              <ng-icon name="lucideExternalLink" class="mr-2 h-4 w-4" />
              {{ 'about.furtherTools.prettier.website' | transloco }}
            </a>
            <a
              hlmBtn
              variant="outline"
              href="https://github.com/prettier/prettier"
              target="_blank"
              rel="noopener noreferrer"
              [aria-label]="'about.furtherTools.prettier.github' | transloco"
            >
              <ng-icon name="lucideGithub" class="mr-2 h-4 w-4" />
              {{ 'about.furtherTools.prettier.github' | transloco }}
            </a>
          </div>
        </article>

        <!-- Vite -->
        <article class="rounded-lg border bg-background p-6 shadow-sm">
          <h2 class="text-xl font-semibold mb-2">
            {{ 'about.furtherTools.vite.title' | transloco }}
          </h2>
          <p class="text-sm text-muted-foreground mb-4">
            {{ 'about.furtherTools.vite.description' | transloco }}
          </p>
          <ul class="list-disc list-inside text-sm text-foreground space-y-1 mb-4">
            <li>{{ 'about.furtherTools.vite.point1' | transloco }}</li>
            <li>{{ 'about.furtherTools.vite.point2' | transloco }}</li>
            <li>{{ 'about.furtherTools.vite.point3' | transloco }}</li>
          </ul>
          <div class="flex gap-3 pt-1">
            <a
              hlmBtn
              variant="ghost"
              href="https://vitejs.dev/"
              target="_blank"
              rel="noopener noreferrer"
              [aria-label]="'about.furtherTools.vite.website' | transloco"
            >
              <ng-icon name="lucideExternalLink" class="mr-2 h-4 w-4" />
              {{ 'about.furtherTools.vite.website' | transloco }}
            </a>
            <a
              hlmBtn
              variant="outline"
              href="https://github.com/vitejs/vite"
              target="_blank"
              rel="noopener noreferrer"
              [aria-label]="'about.furtherTools.vite.github' | transloco"
            >
              <ng-icon name="lucideGithub" class="mr-2 h-4 w-4" />
              {{ 'about.furtherTools.vite.github' | transloco }}
            </a>
          </div>
        </article>
      </section>
    </div>
  `,
})
export class FurtherToolsComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.sidebar.furtherTools') + ' – Spartywind',
        description: this.transloco.translate('about.furtherTools.subtitle'),
      });
    });
  }
}
