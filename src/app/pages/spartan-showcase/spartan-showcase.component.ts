import { ChangeDetectionStrategy, Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideExternalLink,
  lucideComponent,
  lucideLayout,
  lucideBox,
  lucideLayers,
  lucideLibrary,
  lucideSparkles,
  lucideChevronRight,
  lucideArrowRight,
  lucideLayoutDashboard,
  lucideCpu,
  lucideHome,
  lucideBriefcase,
  lucideListChecks,
} from '@ng-icons/lucide';
import { RouterLink } from '@angular/router';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmAccordionImports } from '@spartan-ng/helm/accordion';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { HlmSeparator } from '@spartan-ng/helm/separator';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { HlmTypographyImports } from '@spartan-ng/helm/typography';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmProgressImports } from '@spartan-ng/helm/progress';
import { HlmSwitchImports } from '@spartan-ng/helm/switch';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmCheckboxImports } from '@spartan-ng/helm/checkbox';
import { lucideChevronDown, lucideInfo } from '@ng-icons/lucide';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { SeoService } from '../../seo.server';

@Component({
  selector: 'app-spartan-showcase',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    NgIcon,
    HlmCardImports,
    HlmButton,
    HlmBadge,
    HlmIconImports,
    HlmTypographyImports,
    HlmSeparator,
    HlmAccordionImports,
    HlmTabsImports,
    HlmTableImports,
    HlmScrollAreaImports,
    HlmProgressImports,
    HlmSwitchImports,
    HlmInputImports,
    HlmLabelImports,
    HlmCheckboxImports,
    TranslocoPipe,
  ],
  providers: [
    provideIcons({
      lucideExternalLink,
      lucideComponent,
      lucideLayout,
      lucideBox,
      lucideLayers,
      lucideLibrary,
      lucideSparkles,
      lucideChevronRight,
      lucideArrowRight,
      lucideLayoutDashboard,
      lucideCpu,
      lucideHome,
      lucideBriefcase,
      lucideListChecks,
      lucideChevronDown,
      lucideInfo,
    }),
  ],
  template: `
    <div class="p-4 sm:p-6 lg:p-10 space-y-12 animate-in fade-in duration-500 max-w-7xl mx-auto">
      <!-- Header -->
      <header class="space-y-4 max-w-3xl">
        <h2 hlmH1 class="text-3xl sm:text-4xl lg:text-5xl text-primary flex items-center gap-3">
          <ng-icon name="lucideLibrary" class="h-8 w-8 sm:h-10 sm:w-10"></ng-icon>
          {{ 'showcase.title' | transloco }}
        </h2>
        <p hlmLead class="text-base sm:text-lg">
          {{ 'showcase.subtitle' | transloco }}
        </p>
      </header>

      <!-- Category: Custom Features -->
      <section class="space-y-6">
        <div class="flex items-center gap-2">
          <ng-icon name="lucideSparkles" class="h-6 w-6 text-yellow-500"></ng-icon>
          <h3 hlmH2>{{ 'showcase.custom.title' | transloco }}</h3>
        </div>
        <p class="text-muted-foreground max-w-2xl">
          {{ 'showcase.custom.subtitle' | transloco }}
        </p>
        <div class="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          @for (feat of customFeatures; track feat.route) {
            <div
              hlmCard
              class="flex flex-col h-full border-yellow-500/10 hover:border-yellow-500/30 transition-all hover:shadow-md"
            >
              <div hlmCardHeader>
                <div class="flex items-center gap-3 mb-2">
                  <div class="p-2 rounded-lg bg-yellow-500/10 text-yellow-600">
                    <ng-icon [name]="feat.icon" class="h-5 w-5"></ng-icon>
                  </div>
                  <h4 hlmCardTitle class="text-base">{{ feat.titleKey | transloco }}</h4>
                </div>
                <p hlmCardDescription class="text-xs">{{ feat.descriptionKey | transloco }}</p>
              </div>
              <div hlmCardFooter class="mt-auto">
                <a
                  [routerLink]="['/', lang(), feat.route]"
                  hlmBtn
                  variant="ghost"
                  size="sm"
                  class="w-full gap-2 text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50"
                >
                  {{ 'showcase.custom.explore' | transloco }}
                  <ng-icon name="lucideArrowRight" class="h-4 w-4"></ng-icon>
                </a>
              </div>
            </div>
          }
        </div>
      </section>

      <div hlmSeparator></div>

      <!-- Category: Fundamentals -->
      <section class="space-y-6">
        <div class="flex items-center gap-2">
          <ng-icon name="lucideBox" class="h-6 w-6 text-primary"></ng-icon>
          <h3 hlmH2>{{ 'showcase.categories.fundamentals' | transloco }}</h3>
        </div>
        <div class="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          @for (comp of fundamentals; track comp.name) {
            <div
              hlmCard
              class="flex flex-col h-full border-primary/10 hover:border-primary/30 transition-colors shadow-sm"
            >
              <div hlmCardHeader>
                <div class="flex items-center justify-between">
                  <h4 hlmCardTitle>{{ comp.name }}</h4>
                  <hlm-badge variant="outline">{{ comp.type }}</hlm-badge>
                </div>
                <p hlmCardDescription>{{ comp.descriptionKey | transloco }}</p>
              </div>
              <div class="flex-1 px-6">
                <!-- Preview -->
                <div
                  class="min-h-[100px] py-4 bg-muted/20 rounded-lg flex items-center justify-center border border-border/50 mb-4 overflow-hidden"
                >
                  @switch (comp.name) {
                    @case ('Button') {
                      <div class="flex gap-2">
                        <button hlmBtn size="sm">Primary</button>
                        <button hlmBtn variant="outline" size="sm">Outline</button>
                      </div>
                    }
                    @case ('Badge') {
                      <div class="flex gap-2">
                        <span hlmBadge>Status</span>
                        <span hlmBadge variant="secondary">New</span>
                        <span hlmBadge variant="outline">Label</span>
                      </div>
                    }
                    @case ('Card') {
                      <div hlmCard class="w-32 p-2">
                        <div class="h-2 w-16 bg-muted rounded mb-1"></div>
                        <div class="h-2 w-10 bg-muted/50 rounded"></div>
                      </div>
                    }
                    @case ('Input') {
                      <input hlmInput class="w-40 h-8 text-xs" placeholder="Type here..." />
                    }
                    @case ('Label') {
                      <div class="flex flex-col gap-1 items-center">
                        <label hlmLabel for="showcase-input" class="text-xs">Username</label>
                        <input
                          hlmInput
                          id="showcase-input"
                          class="w-32 h-6 text-[10px]"
                          placeholder="Value"
                        />
                      </div>
                    }
                    @case ('Separator') {
                      <div class="w-40 flex flex-col gap-2">
                        <div class="h-2 w-full bg-muted/30 rounded"></div>
                        <div hlmSeparator></div>
                        <div class="h-2 w-full bg-muted/30 rounded"></div>
                      </div>
                    }
                  }
                </div>

                @if (comp.usedIn) {
                  <div class="mb-4">
                    <p class="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                      {{ 'showcase.custom.usedIn' | transloco }}
                    </p>
                    <a
                      [routerLink]="['/', lang(), comp.usedIn.route]"
                      class="text-xs font-medium text-primary hover:underline flex items-center gap-1"
                    >
                      <ng-icon name="lucideSparkles" class="h-3 w-3 text-yellow-500"></ng-icon>
                      {{ comp.usedIn.nameKey | transloco }}
                    </a>
                  </div>
                }
              </div>
              <div hlmCardFooter class="flex flex-col gap-2">
                <a
                  [routerLink]="['/', lang(), comp.localRoute]"
                  hlmBtn
                  variant="outline"
                  size="sm"
                  class="w-full gap-2"
                >
                  {{ 'showcase.custom.viewExample' | transloco }}
                  <ng-icon name="lucideChevronRight" class="h-4 w-4"></ng-icon>
                </a>
                <a
                  [href]="comp.link"
                  target="_blank"
                  hlmBtn
                  variant="link"
                  class="p-0 gap-2 h-auto text-xs"
                >
                  Official Documentation
                  <ng-icon name="lucideExternalLink" class="h-3 w-3"></ng-icon>
                </a>
              </div>
            </div>
          }
        </div>
      </section>

      <div hlmSeparator></div>

      <!-- Category: Complex Components -->
      <section class="space-y-6">
        <div class="flex items-center gap-2">
          <ng-icon name="lucideLayers" class="h-6 w-6 text-indigo-500"></ng-icon>
          <h3 hlmH2>{{ 'showcase.categories.complex' | transloco }}</h3>
        </div>
        <div class="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          @for (comp of complex; track comp.name) {
            <div
              hlmCard
              class="flex flex-col h-full border-indigo-500/10 hover:border-indigo-500/30 transition-colors shadow-sm"
            >
              <div hlmCardHeader>
                <div class="flex items-center justify-between">
                  <h4 hlmCardTitle>{{ comp.name }}</h4>
                  <hlm-badge
                    variant="secondary"
                    class="bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400"
                  >
                    {{ comp.type }}
                  </hlm-badge>
                </div>
                <p hlmCardDescription>{{ comp.descriptionKey | transloco }}</p>
              </div>

              <div class="flex-1 px-6">
                <!-- Preview -->
                <div
                  class="min-h-[120px] py-4 px-2 bg-muted/20 rounded-lg flex items-center justify-center border border-border/50 mb-4 overflow-hidden"
                >
                  @switch (comp.name) {
                    @case ('Accordion') {
                      <hlm-accordion class="w-full max-w-[200px]">
                        <hlm-accordion-item value="item-1">
                          <h3 class="contents">
                            <button hlmAccordionTrigger class="text-xs py-1">
                              Click me
                              <ng-icon hlmAccIcon name="lucideChevronDown" />
                            </button>
                          </h3>
                          <hlm-accordion-content class="text-[10px]">
                            Content goes here.
                          </hlm-accordion-content>
                        </hlm-accordion-item>
                      </hlm-accordion>
                    }
                    @case ('Tabs') {
                      <hlm-tabs tab="one" class="w-full max-w-[200px]">
                        <hlm-tabs-list class="grid w-full grid-cols-2 h-7">
                          <button hlmTabsTrigger="one" class="text-[10px]">A</button>
                          <button hlmTabsTrigger="two" class="text-[10px]">B</button>
                        </hlm-tabs-list>
                      </hlm-tabs>
                    }
                    @case ('Table') {
                      <div hlmTableContainer class="w-full border rounded overflow-hidden">
                        <table hlmTable class="text-[10px]">
                          <thead hlmTHead>
                            <tr hlmTr>
                              <th hlmTh class="py-1">Item</th>
                              <th hlmTh class="py-1">Val</th>
                            </tr>
                          </thead>
                          <tbody hlmTBody>
                            <tr hlmTr>
                              <td hlmTd class="py-1">A</td>
                              <td hlmTd class="py-1">1</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    }
                    @case ('Scroll Area') {
                      <div
                        class="h-20 w-32 border rounded p-2 overflow-auto bg-background text-[10px]"
                      >
                        Long content that needs scrolling... 1 2 3 4 5 6 7 8 9 10
                      </div>
                    }
                    @case ('Progress') {
                      <div class="w-40 space-y-2">
                        <hlm-progress value="60" class="h-2">
                          <hlm-progress-indicator class="bg-primary" />
                        </hlm-progress>
                        <p class="text-[10px] text-center">60% Complete</p>
                      </div>
                    }
                    @case ('Switch') {
                      <div class="flex items-center gap-2">
                        <hlm-switch id="showcase-switch"></hlm-switch>
                        <label hlmLabel for="showcase-switch" class="text-xs">Toggle</label>
                      </div>
                    }
                  }
                </div>

                @if (comp.usedIn) {
                  <div class="mb-2">
                    <p class="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                      {{ 'showcase.custom.usedIn' | transloco }}
                    </p>
                    <a
                      [routerLink]="['/', lang(), comp.usedIn.route]"
                      class="text-xs font-medium text-indigo-600 hover:underline flex items-center gap-1"
                    >
                      <ng-icon name="lucideSparkles" class="h-3 w-3 text-yellow-500"></ng-icon>
                      {{ comp.usedIn.nameKey | transloco }}
                    </a>
                  </div>
                }
              </div>
              <div hlmCardFooter class="flex flex-col gap-2">
                <a
                  [routerLink]="['/', lang(), comp.localRoute]"
                  hlmBtn
                  variant="outline"
                  size="sm"
                  class="w-full gap-2"
                >
                  {{ 'showcase.custom.viewExample' | transloco }}
                  <ng-icon name="lucideChevronRight" class="h-4 w-4"></ng-icon>
                </a>
                <a
                  [href]="comp.link"
                  target="_blank"
                  hlmBtn
                  variant="link"
                  size="sm"
                  class="w-full gap-2 h-auto text-xs"
                >
                  Official Documentation
                  <ng-icon name="lucideExternalLink" class="h-3 w-3"></ng-icon>
                </a>
              </div>
            </div>
          }
        </div>
      </section>

      <div hlmSeparator></div>

      <!-- Call to Action -->
      <section hlmCard class="bg-primary/5 border-primary/20 p-8 text-center space-y-4">
        <ng-icon name="lucideSparkles" class="h-12 w-12 text-primary mx-auto"></ng-icon>
        <h3 hlmH3>{{ 'showcase.cta.title' | transloco }}</h3>
        <p hlmMuted class="max-w-xl mx-auto">
          {{ 'showcase.cta.description' | transloco }}
        </p>
        <div class="pt-4 flex justify-center gap-4">
          <a hlmBtn href="https://www.spartan.ng" target="_blank" class="gap-2">
            Official Spartan Documentation
            <ng-icon name="lucideExternalLink" class="h-4 w-4"></ng-icon>
          </a>
          <a
            hlmBtn
            variant="outline"
            href="https://github.com/goetzbenjamin/spartan"
            target="_blank"
          >
            GitHub Repository
          </a>
        </div>
      </section>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpartanShowcaseComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);
  protected readonly lang = computed(() => this.transloco.getActiveLang());

  fundamentals = [
    {
      name: 'Button',
      type: 'Helm',
      descriptionKey: 'showcase.components.button.desc',
      link: 'https://www.spartan.ng/components/button',
      localRoute: '/ui/button',
      usedIn: { nameKey: 'showcase.custom.home.title', route: '/home-automation' },
    },
    {
      name: 'Badge',
      type: 'Helm',
      descriptionKey: 'showcase.components.badge.desc',
      link: 'https://www.spartan.ng/components/badge',
      localRoute: '/ui/badge',
      usedIn: { nameKey: 'showcase.custom.iot.title', route: '/iot-cockpit' },
    },
    {
      name: 'Card',
      type: 'Helm',
      descriptionKey: 'showcase.components.card.desc',
      link: 'https://www.spartan.ng/components/card',
      localRoute: '/ui/card',
      usedIn: { nameKey: 'showcase.custom.resources.title', route: '/resources-management' },
    },
    {
      name: 'Input',
      type: 'Helm',
      descriptionKey: 'showcase.components.input.desc',
      link: 'https://www.spartan.ng/components/input',
      localRoute: '/ui/input',
      usedIn: { nameKey: 'showcase.custom.tasks.title', route: '/task-list' },
    },
    {
      name: 'Label',
      type: 'Helm',
      descriptionKey: 'showcase.components.label.desc',
      link: 'https://www.spartan.ng/components/label',
      localRoute: '/ui/label',
      usedIn: { nameKey: 'showcase.custom.home.title', route: '/home-automation' },
    },
    {
      name: 'Separator',
      type: 'Helm',
      descriptionKey: 'showcase.components.separator.desc',
      link: 'https://www.spartan.ng/components/separator',
      localRoute: '/ui/separator',
      usedIn: { nameKey: 'showcase.custom.iot.title', route: '/iot-cockpit' },
    },
  ];

  complex = [
    {
      name: 'Accordion',
      type: 'Brain + Helm',
      descriptionKey: 'showcase.components.accordion.desc',
      link: 'https://www.spartan.ng/components/accordion',
      localRoute: '/ui/accordion',
      usedIn: { nameKey: 'dashboard.tabs.infrastructure', route: '/dashboard' },
    },
    {
      name: 'Tabs',
      type: 'Brain + Helm',
      descriptionKey: 'showcase.components.tabs.desc',
      link: 'https://www.spartan.ng/components/tabs',
      localRoute: '/ui/tabs',
      usedIn: { nameKey: 'showcase.custom.resources.title', route: '/resources-management' },
    },
    {
      name: 'Table',
      type: 'Helm',
      descriptionKey: 'showcase.components.table.desc',
      link: 'https://www.spartan.ng/components/table',
      localRoute: '/ui/table',
      usedIn: { nameKey: 'showcase.custom.tasks.title', route: '/task-list' },
    },
    {
      name: 'Scroll Area',
      type: 'Brain + Helm',
      descriptionKey: 'showcase.components.scroll-area.desc',
      link: 'https://www.spartan.ng/components/scroll-area',
      localRoute: '/ui/scroll-area',
      usedIn: { nameKey: 'showcase.custom.iot.title', route: '/iot-cockpit' },
    },
    {
      name: 'Progress',
      type: 'Brain + Helm',
      descriptionKey: 'showcase.components.progress.desc',
      link: 'https://www.spartan.ng/components/progress',
      localRoute: '/ui/progress',
      usedIn: { nameKey: 'showcase.custom.home.title', route: '/home-automation' },
    },
    {
      name: 'Switch',
      type: 'Brain + Helm',
      descriptionKey: 'showcase.components.switch.desc',
      link: 'https://www.spartan.ng/components/switch',
      localRoute: '/ui/switch',
      usedIn: { nameKey: 'showcase.custom.iot.title', route: '/iot-cockpit' },
    },
  ];

  customFeatures = [
    {
      titleKey: 'showcase.custom.iot.title',
      descriptionKey: 'showcase.custom.iot.desc',
      route: '/iot-cockpit',
      icon: 'lucideCpu',
    },
    {
      titleKey: 'showcase.custom.home.title',
      descriptionKey: 'showcase.custom.home.desc',
      route: '/home-automation',
      icon: 'lucideHome',
    },
    {
      titleKey: 'showcase.custom.resources.title',
      descriptionKey: 'showcase.custom.resources.desc',
      route: '/resources-management',
      icon: 'lucideBriefcase',
    },
    {
      titleKey: 'showcase.custom.tasks.title',
      descriptionKey: 'showcase.custom.tasks.desc',
      route: '/task-list',
      icon: 'lucideListChecks',
    },
  ];

  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.showcase.seo.title'),
        description: this.transloco.translate('common.showcase.seo.description'),
      });
    });
  }
}
