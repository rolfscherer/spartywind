import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  lucideExternalLink,
  lucideTerminal,
  lucideCheckCircle2,
  lucideInfo,
} from '@ng-icons/lucide';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { SeoService } from '../../../seo.server';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-getting-started',
  standalone: true,
  imports: [NgIcon, HlmIcon, HlmBadge, HlmCardImports, TranslocoPipe],
  providers: [provideIcons({ lucideExternalLink, lucideTerminal, lucideCheckCircle2, lucideInfo })],
  template: `
    <div class="container mx-auto py-10 px-4 max-w-4xl">
      <div class="mb-10 text-center">
        <h1 class="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">
          {{ 'about.gettingStarted.title' | transloco }}
        </h1>
        <p class="text-xl text-muted-foreground">
          {{ 'about.gettingStarted.subtitle' | transloco }}
        </p>
      </div>

      <div class="space-y-8">
        <!-- Step 1: Angular CLI -->
        <section hlmCard>
          <div hlmCardHeader>
            <div class="flex items-center justify-between">
              <div hlmCardTitle class="flex items-center gap-2 text-2xl">
                <ng-icon hlm name="lucideTerminal" class="text-primary" />
                {{ 'about.gettingStarted.step1.title' | transloco }}
              </div>
              <span hlmBadge>{{ 'about.gettingStarted.step1.badge' | transloco }}</span>
            </div>
            <p hlmCardDescription>
              {{ 'about.gettingStarted.step1.desc' | transloco }}
            </p>
          </div>
          <div hlmCardContent class="space-y-4">
            <div
              class="bg-zinc-950 text-zinc-50 p-4 rounded-lg font-mono text-sm border border-zinc-800 shadow-inner"
            >
              npm install -g &#64;angular/cli
            </div>
            <p class="text-sm">
              <ng-icon hlm name="lucideInfo" size="sm" class="inline mr-1 text-sky-500" />
              {{ 'about.gettingStarted.step1.note' | transloco }}
              <a
                href="https://nodejs.org/"
                target="_blank"
                rel="noopener noreferrer"
                class="text-primary hover:underline font-medium"
                >Node.js</a
              >
              {{ 'about.gettingStarted.step1.noteSuffix' | transloco }}
            </p>
          </div>
        </section>

        <!-- Step 2: Create Project -->
        <section hlmCard>
          <div hlmCardHeader>
            <div hlmCardTitle class="flex items-center gap-2 text-2xl">
              <ng-icon hlm name="lucideCheckCircle2" class="text-green-500" />
              {{ 'about.gettingStarted.step2.title' | transloco }}
            </div>
            <p hlmCardDescription>
              {{ 'about.gettingStarted.step2.desc' | transloco }}
            </p>
          </div>
          <div hlmCardContent class="space-y-4">
            <div
              class="bg-zinc-950 text-zinc-50 p-4 rounded-lg font-mono text-sm border border-zinc-800 shadow-inner"
            >
              ng new my-awesome-app --style=css --ssr
            </div>
            <p class="text-sm text-muted-foreground">
              {{ 'about.gettingStarted.step2.tip' | transloco }}
            </p>
          </div>
        </section>

        <!-- Step 3: Tailwind CSS -->
        <section hlmCard>
          <div hlmCardHeader>
            <div hlmCardTitle class="flex items-center gap-2 text-2xl text-[#38bdf8]">
              <svg
                class="h-6 w-6 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.696 10.61 14.807 11.75 17.2 11.75c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C15.505 5.94 14.394 4.8 12.001 4.8zm-6 6.95c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.207 1.226 2.318 2.366 4.712 2.366 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624-1.207-1.226-2.318-2.366-4.712-2.366z"
                />
              </svg>
              {{ 'about.gettingStarted.step3.title' | transloco }}
            </div>
            <p hlmCardDescription>{{ 'about.gettingStarted.step3.desc' | transloco }}</p>
          </div>
          <div hlmCardContent class="space-y-4">
            <div
              class="bg-zinc-950 text-zinc-50 p-4 rounded-lg font-mono text-sm border border-zinc-800 shadow-inner"
            >
              ng add tailwindcss
            </div>
            <p class="text-sm flex flex-col gap-2">
              <a
                href="https://tailwindcss.com/docs/guides/angular"
                target="_blank"
                rel="noopener noreferrer"
                class="text-primary hover:underline inline-flex items-center gap-1 font-medium"
              >
                {{ 'about.gettingStarted.step3.tailwindOfficial' | transloco }}
                <ng-icon hlm name="lucideExternalLink" size="xs" />
              </a>
              <a
                href="https://angular.dev/guide/tailwind"
                target="_blank"
                rel="noopener noreferrer"
                class="text-primary hover:underline inline-flex items-center gap-1 font-medium"
              >
                {{ 'about.gettingStarted.step3.angularGuide' | transloco }}
                <ng-icon hlm name="lucideExternalLink" size="xs" />
              </a>
            </p>
          </div>
        </section>

        <!-- Step 4: Spartan UI -->
        <section hlmCard class="border-primary/20 bg-primary/5">
          <div hlmCardHeader>
            <div hlmCardTitle class="flex items-center gap-2 text-2xl">
              <img src="/favicon.svg" alt="Rocket" class="h-6 w-6" />
              {{ 'about.gettingStarted.step4.title' | transloco }}
            </div>
            <p hlmCardDescription>
              {{ 'about.gettingStarted.step4.desc' | transloco }}
            </p>
          </div>
          <div hlmCardContent class="space-y-6">
            <div class="space-y-3">
              <p class="font-semibold text-sm">
                {{ 'about.gettingStarted.step4.cliInstall' | transloco }}
              </p>
              <div
                class="bg-zinc-950 text-zinc-50 p-4 rounded-lg font-mono text-sm border border-zinc-800 shadow-inner"
              >
                npm install -D &#64;spartan-ng/cli
              </div>
            </div>

            <div class="space-y-3">
              <p class="font-semibold text-sm">
                {{ 'about.gettingStarted.step4.init' | transloco }}
              </p>
              <div
                class="bg-zinc-950 text-zinc-50 p-4 rounded-lg font-mono text-sm border border-zinc-800 shadow-inner"
              >
                ng g &#64;spartan-ng/cli:init
              </div>
              <p class="text-xs text-muted-foreground italic">
                {{ 'about.gettingStarted.step4.nxNote' | transloco }}
              </p>
            </div>

            <div class="space-y-3">
              <p class="font-semibold text-sm">
                {{ 'about.gettingStarted.step4.addUi' | transloco }}
              </p>
              <div
                class="bg-zinc-950 text-zinc-50 p-4 rounded-lg font-mono text-sm border border-zinc-800 shadow-inner"
              >
                ng g &#64;spartan-ng/cli:ui
              </div>
              <div class="text-sm space-y-2 mt-2">
                <p>{{ 'about.gettingStarted.step4.cliPrompt' | transloco }}</p>
                <ul class="list-disc list-inside text-xs space-y-1 ml-2">
                  <li>
                    <strong>{{ 'about.gettingStarted.step4.brain' | transloco }}</strong>
                    {{ 'about.gettingStarted.step4.brainDesc' | transloco }}
                  </li>
                  <li>
                    <strong>{{ 'about.gettingStarted.step4.helm' | transloco }}</strong>
                    {{ 'about.gettingStarted.step4.helmDesc' | transloco }}
                  </li>
                  <li>{{ 'about.gettingStarted.step4.deps' | transloco }}</li>
                </ul>
              </div>
            </div>

            <div class="pt-4 border-t border-primary/10">
              <p class="text-sm">
                {{ 'about.gettingStarted.step4.explore' | transloco }}:
                <br />
                <a
                  href="https://www.spartan.ng"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-primary hover:underline inline-flex items-center gap-1 font-medium mt-2"
                >
                  {{ 'about.gettingStarted.step4.spartanSite' | transloco }}
                  <ng-icon hlm name="lucideExternalLink" size="xs" />
                </a>
              </p>
            </div>
          </div>
        </section>
      </div>

      <footer class="mt-16 pt-10 border-t text-center text-muted-foreground">
        <p>{{ 'about.gettingStarted.footer' | transloco }}</p>
        <p class="mt-2">
          Entwickelt von
          <a
            href="https://allerate.com"
            target="_blank"
            rel="noopener"
            class="text-primary hover:underline"
            >allerate</a
          >
        </p>
      </footer>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GettingStartedComponent {
  private readonly seo = inject(SeoService);

  constructor() {
    this.seo.updateMeta({
      title: 'Getting Started – Spartywind',
      description:
        'Learn how to set up Angular, Tailwind CSS, and Spartan UI from scratch with this step-by-step installation guide.',
    });
  }
}
