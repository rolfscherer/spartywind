import { Component, computed, inject, signal, Injector } from '@angular/core';
import { NgIcon, provideIcons, NgIconsToken } from '@ng-icons/core';
import {
  lucideCheck,
  lucideCircleArrowUp,
  lucideBell,
  lucideCheckCircle,
  lucideSearch,
  lucideHome,
  lucideUser,
  lucideSettings,
  lucidePlus,
  lucideTrash,
  lucideChevronDown,
  lucideMail,
  lucideGithub,
  lucideLayers,
  lucideShield,
  lucideChevronRight,
} from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmInput } from '@spartan-ng/helm/input';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { IconExampleDefault } from './icon-example-default';
import { IconExampleSize } from './icon-example-size';
import { IconExampleResponsive } from './icon-example-responsive';
import { IconExampleMultiple } from './icon-example-multiple';

import iconDefaultSnippet from './icon-example-default.ts?raw' with {
  loader: 'text',
};
import iconSizeSnippet from './icon-example-size.ts?raw' with {
  loader: 'text',
};
import iconResponsiveSnippet from './icon-example-responsive.ts?raw' with {
  loader: 'text',
};
import iconMultipleSnippet from './icon-example-multiple.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    IconExampleDefault,
    IconExampleSize,
    IconExampleResponsive,
    IconExampleMultiple,
    HlmInput,
    NgIcon,
    HlmIcon,
  ],
  providers: [
    provideIcons({
      lucideCheck,
      lucideCircleArrowUp,
      lucideBell,
      lucideCheckCircle,
      lucideSearch,
      lucideHome,
      lucideUser,
      lucideSettings,
      lucidePlus,
      lucideTrash,
      lucideChevronDown,
      lucideMail,
      lucideGithub,
      lucideLayers,
      lucideShield,
      lucideChevronRight,
      lucideLoader2:
        ' <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-loader-2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>',
      lucideCloudDownload:
        '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-download"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m8 17 4 4 4-4"/></svg>',
    }),
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Icon</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Visual cues for enhancing user interaction, powered by <code>ng-icons</code>.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          The standard icon usage with the <code>hlm</code> directive for consistent styling.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-icon-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="icon-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Size -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Sizes</h3>
        <p class="text-sm text-muted-foreground">
          Icons can be sized using the <code>size</code> attribute or predefined variants.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-icon-example-size />
          </div>
          <app-code secondTab [code]="sizeSnippet" fileName="icon-example-size.ts" />
        </app-tabs>
      </section>

      <!-- Responsive -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Responsive Size</h3>
        <p class="text-sm text-muted-foreground">
          Adjust icon sizes responsively using Tailwind CSS text-size utilities.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-icon-example-responsive />
          </div>
          <app-code secondTab [code]="responsiveSnippet" fileName="icon-example-responsive.ts" />
        </app-tabs>
      </section>

      <!-- Multiple Sets -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Multiple Icon Sets</h3>
        <p class="text-sm text-muted-foreground">
          Mix and match icons from different libraries like Lucide and Remix Icon.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-icon-example-multiple />
          </div>
          <app-code secondTab [code]="multipleSnippet" fileName="icon-example-multiple.ts" />
        </app-tabs>
      </section>

      <!-- Searchable Icons -->
      <section class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-xl font-bold dark:text-white">Lucide Library</h3>
            <p class="text-sm text-muted-foreground">
              Browse available Lucide icons. Load the full set on demand to explore the entire
              library.
            </p>
          </div>
          @if (!_allIconsLoaded()) {
            <button
              hlmBtn
              size="sm"
              variant="outline"
              class="cursor-pointer"
              (click)="loadAllIcons()"
              [disabled]="_isLoadingAll()"
            >
              @if (_isLoadingAll()) {
                <ng-icon name="lucideLoader2" class="mr-2 h-4 w-4 animate-spin" />
                Loading...
              } @else {
                <ng-icon name="lucideCloudDownload" class="mr-2 h-4 w-4" />
                Load 1400+ Icons
              }
            </button>
          } @else {
            <div
              class="flex items-center text-xs font-medium text-green-600 dark:text-green-400 bg-green-500/10 px-2.5 py-1 rounded-full border border-green-500/20"
            >
              <ng-icon name="lucideCheck" class="mr-1.5 h-3.5 w-3.5" />
              Full Library Loaded
            </div>
          }
        </div>

        <input
          #searchQuery
          class="w-full"
          hlmInput
          placeholder="Search icons..."
          type="text"
          (input)="_searchQuery.set(searchQuery.value)"
        />
        <div
          class="border rounded-md grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 p-4 bg-muted/5 max-h-[600px] overflow-y-auto"
        >
          @for (icon of _filteredIcons(); track icon) {
            <div
              class="flex flex-col items-center gap-2 p-3 rounded-lg border bg-background hover:border-primary transition-colors cursor-default group"
            >
              <ng-icon
                hlm
                size="lg"
                [name]="icon"
                class="group-hover:scale-110 transition-transform"
              />
              <span class="text-[10px] text-center font-mono break-all opacity-70">{{ icon }}</span>
            </div>
          }
        </div>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm border-collapse">
            <thead>
              <tr class="border-b border-border">
                <th class="py-2 font-semibold">Directive</th>
                <th class="py-2 font-semibold">Selector</th>
                <th class="py-2 font-semibold">Inputs</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b border-border">
                <td class="py-3 font-mono">HlmIcon</td>
                <td class="py-3 font-mono">[hlmIcon], ng-icon[hlm]</td>
                <td class="py-3">
                  <ul class="list-disc ml-4 space-y-1">
                    <li><code>size: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | 'none' | string</code></li>
                    <li><code>color: string</code></li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            1. Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui icon'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            2. Imports
          </h4>
          <app-code [code]="importsSnippet" language="ts" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            3. Usage
          </h4>
          <app-code [code]="usageSnippet" language="ts" />
        </div>
      </section>
    </div>
  `,
})
export class IconComponent {
  private readonly seo = inject(SeoService);
  private readonly _injector = inject(Injector);
  protected readonly _isLoadingAll = signal<boolean>(false);
  protected readonly _allIconsLoaded = signal<boolean>(false);

  constructor() {
    this.seo.updateMeta({
      title: 'Icon Component – UI Components',
      description:
        'Visual cues for enhancing user interaction, powered by ng-icons. Learn how to use and size icons with the HlmIcon directive.',
    });
  }
  protected readonly defaultSnippet = iconDefaultSnippet;
  protected readonly sizeSnippet = iconSizeSnippet;
  protected readonly responsiveSnippet = iconResponsiveSnippet;
  protected readonly multipleSnippet = iconMultipleSnippet;

  protected readonly _searchQuery = signal<string>('');

  protected readonly _allIcons = signal<string[]>([
    'lucideCheck',
    'lucideCircleArrowUp',
    'lucideBell',
    'lucideCheckCircle',
    'lucideSearch',
    'lucideHome',
    'lucideUser',
    'lucideSettings',
    'lucidePlus',
    'lucideTrash',
    'lucideChevronDown',
    'lucideMail',
    'lucideGithub',
    'lucideLayers',
    'lucideShield',
    'lucideChevronRight',
  ]);

  async loadAllIcons() {
    if (this._allIconsLoaded() || this._isLoadingAll()) return;

    this._isLoadingAll.set(true);
    try {
      const lucideIcons = await import('@ng-icons/lucide');
      const iconNames = Object.keys(lucideIcons).filter((key) => key.startsWith('lucide'));

      // Wir registrieren die Icons im lokalen Provider-Token der Komponente
      // Da wir in der Komponente sind, können wir den Token abrufen
      const currentIcons = this._injector.get(NgIconsToken);
      if (currentIcons && currentIcons.length > 0) {
        Object.assign(currentIcons[0], lucideIcons);
      }

      this._allIcons.set(iconNames);
      this._allIconsLoaded.set(true);
    } catch (error) {
      console.error('Failed to load icons', error);
    } finally {
      this._isLoadingAll.set(false);
    }
  }

  protected readonly _filteredIcons = computed(() => {
    const query = this._searchQuery().toLowerCase();
    return this._allIcons().filter((icon) => icon.toLowerCase().includes(query));
  });

  protected readonly importsSnippet = `
import { HlmIcon } from '@spartan-ng/helm/icon';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck } from '@ng-icons/lucide';

// In your component providers
providers: [provideIcons({ lucideCheck })]
`;

  protected readonly usageSnippet = `
<ng-icon hlm name="lucideCheck" size="sm" />
`;
}
