import { Component, inject } from '@angular/core';
import { ThemeService, Theme, BaseTheme } from '../../theme.service';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck, lucideSettings, lucideBell, lucideInfo } from '@ng-icons/lucide';
import { CommonModule } from '@angular/common';
import { SeoService } from '../../seo.server';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmSwitchImports } from '@spartan-ng/helm/switch';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    NgIcon,
    HlmButton,
    HlmBadge,
    HlmCardImports,
    HlmSwitchImports,
    HlmAlertImports,
    HlmIcon,
    TranslocoPipe,
  ],
  providers: [provideIcons({ lucideCheck, lucideSettings, lucideBell, lucideInfo })],
  template: `
    <div class="p-6 space-y-10 max-w-5xl mx-auto animate-in fade-in duration-500">
      <div>
        <h2 class="text-3xl font-bold tracking-tight mb-2 dark:text-white">
          {{ 'settings.title' | transloco }}
        </h2>
        <p class="text-muted-foreground italic mb-6">
          {{ 'settings.subtitle' | transloco }}
        </p>
      </div>

      <div class="grid gap-10 lg:grid-cols-2">
        <!-- Configuration Column -->
        <div class="space-y-8">
          <!-- Theme Selection -->
          <section class="space-y-4">
            <h3 class="text-lg font-semibold dark:text-gray-200">
              {{ 'settings.themeColor' | transloco }}
            </h3>
            <p class="text-sm text-muted-foreground">
              {{ 'settings.themeColorDesc' | transloco }}
            </p>

            <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
              @for (theme of themes; track theme.name) {
                <button
                  (click)="themeService.setTheme(theme.name)"
                  class="relative flex items-center justify-between p-3 rounded-lg border-2 transition-all hover:bg-accent/50"
                  [class.border-primary]="themeService.activeTheme() === theme.name"
                  [class.border-transparent]="themeService.activeTheme() !== theme.name"
                  [class.bg-accent]="themeService.activeTheme() === theme.name"
                >
                  <div class="flex items-center gap-2.5">
                    <div
                      class="h-5 w-5 rounded-full border shadow-sm"
                      [style.background-color]="theme.color"
                    ></div>
                    <span class="text-xs font-medium capitalize">{{ theme.name }}</span>
                  </div>
                  @if (themeService.activeTheme() === theme.name) {
                    <ng-icon name="lucideCheck" class="text-primary h-3.5 w-3.5"></ng-icon>
                  }
                </button>
              }
            </div>
          </section>

          <!-- Base Theme Selection -->
          <section class="space-y-4">
            <h3 class="text-lg font-semibold dark:text-gray-200">
              {{ 'settings.basePalette' | transloco }}
            </h3>
            <p class="text-sm text-muted-foreground">
              {{ 'settings.basePaletteDesc' | transloco }}
            </p>

            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-3">
              @for (base of baseThemes; track base.name) {
                <button
                  (click)="themeService.setBaseTheme(base.name)"
                  class="relative flex items-center justify-between p-3 rounded-lg border-2 transition-all hover:bg-accent/50"
                  [class.border-primary]="themeService.activeBaseTheme() === base.name"
                  [class.border-transparent]="themeService.activeBaseTheme() !== base.name"
                  [class.bg-accent]="themeService.activeBaseTheme() === base.name"
                >
                  <div class="flex items-center gap-2.5">
                    <div
                      class="h-5 w-5 rounded-full border shadow-sm"
                      [style.background-color]="base.color"
                    ></div>
                    <span class="text-xs font-medium capitalize">{{ base.name }}</span>
                  </div>
                  @if (themeService.activeBaseTheme() === base.name) {
                    <ng-icon name="lucideCheck" class="text-primary h-3.5 w-3.5"></ng-icon>
                  }
                </button>
              }
            </div>
          </section>
        </div>

        <!-- Preview Column -->
        <div class="space-y-6 lg:sticky lg:top-6">
          <h3 class="text-lg font-semibold dark:text-gray-200">
            {{ 'settings.livePreview' | transloco }}
          </h3>
          <p class="text-sm text-muted-foreground">
            {{ 'settings.previewDesc' | transloco }}
          </p>

          <section hlmCard class="border-2 border-primary/20 shadow-lg">
            <div hlmCardHeader>
              <div hlmCardTitle class="flex items-center gap-2">
                <ng-icon name="lucideSettings" hlm class="h-5 w-5 text-primary"></ng-icon>
                {{ 'settings.themeableComponents' | transloco }}
              </div>
              <p hlmCardDescription>{{ 'settings.themeableDesc' | transloco }}</p>
            </div>
            <div hlmCardContent class="space-y-6">
              <!-- Buttons -->
              <div class="space-y-3">
                <span
                  class="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block"
                >
                  {{ 'settings.buttons' | transloco }}
                </span>
                <div class="flex flex-wrap gap-2">
                  <button hlmBtn>{{ 'settings.primaryAction' | transloco }}</button>
                  <button hlmBtn variant="secondary">{{ 'settings.secondary' | transloco }}</button>
                  <button hlmBtn variant="outline">{{ 'settings.outline' | transloco }}</button>
                  <button hlmBtn variant="ghost" size="sm">
                    {{ 'settings.ghost' | transloco }}
                  </button>
                </div>
              </div>

              <!-- Badges -->
              <div class="space-y-3">
                <span
                  class="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block"
                >
                  {{ 'settings.badges' | transloco }}
                </span>
                <div class="flex flex-wrap gap-2">
                  <span hlmBadge>{{ 'settings.default' | transloco }}</span>
                  <span hlmBadge variant="secondary">{{ 'settings.secondary' | transloco }}</span>
                  <span hlmBadge variant="outline">{{ 'settings.outline' | transloco }}</span>
                  <span hlmBadge class="bg-primary/10 text-primary border-primary/20">{{
                    'settings.custom' | transloco
                  }}</span>
                </div>
              </div>

              <!-- Switches & Info -->
              <div class="space-y-3">
                <span
                  class="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block"
                >
                  {{ 'settings.interactive' | transloco }}
                </span>
                <div
                  class="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/10"
                >
                  <div class="flex items-center gap-3">
                    <ng-icon name="lucideBell" class="text-primary"></ng-icon>
                    <span class="text-sm font-medium">{{
                      'settings.notifications' | transloco
                    }}</span>
                  </div>
                  <hlm-switch [checked]="true"></hlm-switch>
                </div>
              </div>

              <!-- Alerts -->
              <div hlmAlert class="border-l-4 border-l-primary">
                <ng-icon hlm name="lucideInfo" hlmAlertIcon class="text-primary"></ng-icon>
                <h4 hlmAlertTitle class="text-primary">
                  {{ 'settings.styleVerification' | transloco }}
                </h4>
                <p hlmAlertDescription>
                  {{ 'settings.styleVerificationDesc' | transloco }}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  `,
})
export class SettingsComponent {
  private readonly seo = inject(SeoService);
  private readonly transloco = inject(TranslocoService);
  constructor() {
    this.transloco.selectTranslation().subscribe(() => {
      this.seo.updateMeta({
        title: this.transloco.translate('common.settings.seo.title'),
        description: this.transloco.translate('common.settings.seo.description'),
        index: false,
      });
    });
  }
  protected readonly themeService = inject(ThemeService);

  themes: { name: Theme; color: string }[] = [
    { name: 'default', color: '#000000' }, // Zinc/Neutral
    { name: 'red', color: '#ef4444' },
    { name: 'rose', color: '#e11d48' },
    { name: 'orange', color: '#f97316' },
    { name: 'green', color: '#22c55e' },
    { name: 'blue', color: '#3b82f6' },
    { name: 'yellow', color: '#eab308' },
    { name: 'violet', color: '#8b5cf6' },
    { name: 'sparty', color: '#735c3f' },
    { name: 'plasma', color: '#8b5cf6' }, // Approximate, will use oklch in CSS
  ];

  baseThemes: { name: BaseTheme; color: string }[] = [
    { name: 'zinc', color: '#52525b' },
    { name: 'slate', color: '#475569' },
    { name: 'stone', color: '#57534e' },
    { name: 'gray', color: '#4b5563' },
    { name: 'neutral', color: '#525252' },
    { name: 'sparty', color: '#735c3f' },
    { name: 'plasma', color: '#4c1d95' },
  ];
}
