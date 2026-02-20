import { ChangeDetectionStrategy, Component, inject, computed } from '@angular/core';
import { HlmTypographyImports } from '@spartan-ng/helm/typography';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButton } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { RouterLink } from '@angular/router';
import {
  lucideRocket,
  lucideLayers,
  lucideSparkles,
  lucidePalette,
  lucideCpu,
  lucideWorkflow,
} from '@ng-icons/lucide';
import { SeoService } from '../../seo.server';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HlmTypographyImports, HlmCardImports, HlmButton, NgIcon, TranslocoPipe, RouterLink],
  providers: [
    provideIcons({
      lucideRocket,
      lucideLayers,
      lucideSparkles,
      lucidePalette,
      lucideCpu,
      lucideWorkflow,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative p-4 sm:p-6 lg:p-10 space-y-10 max-w-6xl mx-auto overflow-hidden">
      <!-- Background Decorations -->
      <div
        class="absolute -top-24 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"
      ></div>
      <div
        class="absolute top-1/2 -right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] -z-10"
      ></div>

      <!-- Hero -->
      <section class="space-y-4 relative">
        <h1
          hlmH1
          class="flex flex-wrap items-center gap-2 sm:gap-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight p-1 leading-normal"
        >
          <ng-icon
            name="lucideRocket"
            class="h-8 w-8 sm:h-10 sm:w-10 text-primary animate-bounce shadow-primary/20"
          ></ng-icon>
          <span
            class="bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600 dark:to-blue-400"
          >
            {{ 'home.hero.title' | transloco }}
          </span>
          <span class="text-foreground">{{ 'home.hero.subtitle' | transloco }}</span>
        </h1>
        <p hlmLead class="text-muted-foreground text-base sm:text-lg max-w-3xl leading-relaxed">
          {{ 'home.hero.description' | transloco }}
        </p>
        <p hlmP class="text-muted-foreground text-sm sm:text-base max-w-3xl leading-relaxed">
          {{ 'home.hero.demoNote.intro' | transloco }}
          {{ 'home.hero.demoNote.code' | transloco }}
          <a
            class="underline underline-offset-2 text-primary hover:text-primary/80 focus:outline-none focus:ring-2 focus:ring-primary rounded-sm"
            href="https://github.com/rolfscherer/spartywind"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Repository spartywind öffnen (neuer Tab)"
            >github.com/rolfscherer/spartywind</a
          >.
        </p>
      </section>

      <!-- Highlights -->
      <section class="grid gap-6 md:grid-cols-2">
        <article
          hlmCard
          class="border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-shadow"
        >
          <div hlmCardHeader class="space-y-2">
            <h2 hlmH3 class="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <ng-icon name="lucideLayers" class="h-6 w-6"></ng-icon>
              {{ 'home.architecture.title' | transloco }}
            </h2>
            <p hlmMuted>{{ 'home.architecture.description' | transloco }}</p>
          </div>
          <div hlmCardContent class="space-y-3">
            <ul hlmUl>
              <li>
                <span class="text-blue-500 mr-2">●</span>
                <strong>{{ 'home.architecture.points.standalone' | transloco }}</strong>
              </li>
              <li>
                <span class="text-blue-500 mr-2">●</span>
                <strong>{{ 'home.architecture.points.onPush' | transloco }}</strong>
              </li>
              <li>
                <span class="text-blue-500 mr-2">●</span>
                <strong>{{ 'home.architecture.points.signals' | transloco }}</strong>
              </li>
              <li>
                <span class="text-blue-500 mr-2">●</span>
                <strong>{{ 'home.architecture.points.ssr' | transloco }}</strong>
              </li>
            </ul>
          </div>
        </article>

        <article
          hlmCard
          class="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow"
        >
          <div hlmCardHeader class="space-y-2">
            <h2 hlmH3 class="flex items-center gap-2 text-primary">
              <ng-icon name="lucideSparkles" class="h-6 w-6"></ng-icon>
              {{ 'home.uiBlocks.title' | transloco }}
            </h2>
            <p hlmMuted>{{ 'home.uiBlocks.description' | transloco }}</p>
          </div>
          <div hlmCardContent class="space-y-3">
            <p class="text-sm">
              {{ 'home.uiBlocks.intro' | transloco }}
            </p>
            <ul hlmUl>
              <li>
                <span class="text-primary mr-2">●</span>
                {{ 'home.uiBlocks.points.directives' | transloco }}
              </li>
              <li>
                <span class="text-primary mr-2">●</span>
                {{ 'home.uiBlocks.points.controlFlow' | transloco }}
              </li>
              <li>
                <span class="text-primary mr-2">●</span>
                {{ 'home.uiBlocks.points.patterns' | transloco }}
              </li>
            </ul>
          </div>
        </article>
      </section>

      <!-- Technologies -->
      <section hlmCard class="bg-muted/30 border-dashed">
        <div hlmCardHeader>
          <h2 hlmH3 class="flex items-center gap-2">
            <ng-icon name="lucidePalette" class="h-6 w-6 text-orange-500"></ng-icon>
            {{ 'home.technologies.title' | transloco }}
          </h2>
          <p hlmMuted>{{ 'home.technologies.description' | transloco }}</p>
        </div>
        <div hlmCardContent class="grid gap-6 md:grid-cols-2">
          <div
            class="p-4 rounded-xl bg-background border border-red-100 dark:border-red-900/30 space-y-2"
          >
            <h3 hlmH4 class="text-red-600 dark:text-red-400">
              {{ 'home.technologies.angular.title' | transloco }}
            </h3>
            <p hlmP class="text-sm">
              {{ 'home.technologies.angular.description' | transloco }}
            </p>
          </div>
          <div
            class="p-4 rounded-xl bg-background border border-blue-100 dark:border-blue-900/30 space-y-2"
          >
            <h3 hlmH4 class="text-blue-600 dark:text-blue-400">
              {{ 'home.technologies.tailwind.title' | transloco }}
            </h3>
            <p hlmP class="text-sm">
              {{ 'home.technologies.tailwind.description' | transloco }}
            </p>
          </div>
          <div
            class="p-4 rounded-xl bg-background border border-amber-100 dark:border-amber-900/30 space-y-2"
          >
            <h3 hlmH4 class="text-amber-600 dark:text-amber-400">
              {{ 'home.technologies.spartan.title' | transloco }}
            </h3>
            <p hlmP class="text-sm">
              {{ 'home.technologies.spartan.description' | transloco }}
            </p>
          </div>
          <div
            class="p-4 rounded-xl bg-background border border-green-100 dark:border-green-900/30 space-y-2"
          >
            <h3 hlmH4 class="text-green-600 dark:text-green-400">
              {{ 'home.technologies.dx.title' | transloco }}
            </h3>
            <p hlmP class="text-sm flex items-start gap-2">
              <ng-icon name="lucideCpu" class="mt-0.5 h-4 w-4"></ng-icon>
              <span>
                {{ 'home.technologies.dx.description' | transloco }}
              </span>
            </p>
          </div>
        </div>
      </section>

      <!-- Getting started CTA -->
      <section
        hlmCard
        class="bg-gradient-to-br from-primary/10 via-background to-blue-500/10 border-primary/20 shadow-lg"
      >
        <div
          hlmCardContent
          class="flex flex-col md:flex-row md:items-center md:justify-between gap-6 py-8"
        >
          <div class="space-y-1">
            <h3 hlmH3 class="flex items-center gap-2 text-xl sm:text-2xl">
              <ng-icon name="lucideWorkflow" class="h-6 w-6 text-primary"></ng-icon>
              {{ 'home.cta.title' | transloco }}
            </h3>
            <p hlmMuted class="text-sm sm:text-base font-medium">
              {{ 'home.cta.description' | transloco }}
            </p>
          </div>
          <div class="flex flex-wrap gap-3">
            <a
              hlmBtn
              [routerLink]="['/', lang(), 'ui', 'accordion']"
              class="no-underline px-4 sm:px-6 shadow-md flex-1 sm:flex-none justify-center"
              >{{ 'home.cta.browse' | transloco }}</a
            >
            <a
              hlmBtn
              variant="outline"
              [routerLink]="['/', lang(), 'dashboard']"
              class="no-underline px-4 sm:px-6 flex-1 sm:flex-none justify-center"
              >{{ 'home.cta.cockpit' | transloco }}</a
            >
          </div>
        </div>
      </section>
    </div>
  `,
})
export class HomeComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);

  protected readonly translocoService = inject(TranslocoService);
  protected readonly lang = computed(() => this.translocoService.getActiveLang());

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.home.seo.title'),
        description: this.transloco.translate('common.home.seo.description'),
      });
    });
  }
}
