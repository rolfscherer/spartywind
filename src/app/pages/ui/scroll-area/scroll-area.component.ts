import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { ScrollAreaExampleDefault } from './scroll-area-example-default';
import { ScrollAreaExampleHorizontal } from './scroll-area-example-horizontal';
import { ScrollAreaExampleThemed } from './scroll-area-example-themed';

@Component({
  selector: 'app-scroll-area',
  imports: [
    Tabs,
    Code,
    CodePreview,
    ScrollAreaExampleDefault,
    ScrollAreaExampleHorizontal,
    ScrollAreaExampleThemed,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Scroll Area</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          Augments native scroll functionality for custom, cross-browser styling.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The Scroll Area component is built on top of the excellent
          <a
            href="https://ngx-scrollbar.netlify.app/"
            target="_blank"
            class="text-blue-600 hover:underline"
            >ngx-scrollbar</a
          >
          library. It provides a consistent, customizable look for scrollbars across different
          browsers and operating systems, while maintaining native scrolling performance.
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the scroll area component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui scroll-area" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui scroll-area" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <app-code [code]="usageSnippet" fileName="scroll-area-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default (Vertical)</h3>
        <p class="text-sm text-muted-foreground">
          Standard vertical scroll area with a list of items and compact scrollbar.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-scroll-area-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="scroll-area-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Horizontal -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Horizontal Scrolling</h3>
        <p class="text-sm text-muted-foreground">
          Scroll area configured for horizontal overflow, ideal for image galleries or wide tables.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-scroll-area-example-horizontal />
          </div>
          <app-code
            secondTab
            [code]="horizontalSnippet"
            fileName="scroll-area-example-horizontal.ts"
          />
        </app-tabs>
      </section>

      <!-- Themed -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Themed Variants</h3>
        <p class="text-sm text-muted-foreground">
          Showcasing how to apply custom backgrounds and borders to match your application's design
          language.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-scroll-area-example-themed />
          </div>
          <app-code secondTab [code]="themedSnippet" fileName="scroll-area-example-themed.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The <code>hlm</code> directive is used to apply Spartan UI styling to the
            <code>ng-scrollbar</code> component.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmScrollArea</td>
                  <td class="py-3 font-mono">ng-scrollbar[hlm]</td>
                  <td class="py-3 text-muted-foreground">
                    Applies the spartan/ui styling to the <code>ng-scrollbar</code> component.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class ScrollAreaComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Scroll Area Component – UI Components',
      description:
        'Augments native scroll functionality with custom styling and cross-browser consistency. Learn how to use horizontal and themed scroll areas.',
    });
  }
  protected readonly usageSnippet = `
import { NgScrollbarModule } from 'ngx-scrollbar';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';

@Component({
  imports: [NgScrollbarModule, HlmScrollAreaImports],
  template: \`
    <ng-scrollbar hlm class="h-72 w-48 border rounded-md">
       <div class="p-4">Your content here...</div>
    </ng-scrollbar>
  \`,
})
export class MyComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { HlmSeparator } from '@spartan-ng/helm/separator';
import { NgScrollbarModule } from 'ngx-scrollbar';

@Component({
  selector: 'app-scroll-area-example-default',
  imports: [HlmSeparator, HlmScrollAreaImports, NgScrollbarModule],
  template: \`
    <ng-scrollbar hlm class="h-72 w-48 rounded-md border" appearance="compact">
      <div class="p-4">
        <h4 class="mb-4 text-sm font-medium text-blue-600">Release Tags</h4>
        @for (tag of tags; track tag) {
          <div class="text-sm">
            {{ tag }}
            <div hlmSeparator class="my-2"></div>
          </div>
        }
      </div>
    </ng-scrollbar>
  \`,
})
export class ScrollAreaExampleDefault {
  public tags = Array.from({ length: 50 }).map((_, i, a) => \`v2.0.0-rc.\${a.length - i}\`);
}
  `;

  protected readonly horizontalSnippet = `
import { Component } from '@angular/core';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { NgScrollbarModule } from 'ngx-scrollbar';

@Component({
  selector: 'app-scroll-area-example-horizontal',
  imports: [HlmScrollAreaImports, NgScrollbarModule],
  template: \`
    <ng-scrollbar hlm class="w-full max-w-lg rounded-md border whitespace-nowrap bg-muted/5">
      <div class="flex w-max space-x-4 p-4">
        @for (artwork of _works; track artwork.artist) {
          <figure class="shrink-0">
            <div class="overflow-hidden rounded-md border shadow-sm">
              <img [src]="artwork.art" class="aspect-[3/4] h-64 w-48 object-cover transition-transform hover:scale-105" />
            </div>
            <figcaption class="text-muted-foreground pt-2 text-xs">
              Photo by <span class="text-foreground font-semibold">{{ artwork.artist }}</span>
            </figcaption>
          </figure>
        }
      </div>
    </ng-scrollbar>
  \`,
})
export class ScrollAreaExampleHorizontal {
  protected readonly _works = [
    { artist: 'Ornella Binni', art: '...' },
    { artist: 'Tom Byrom', art: '...' },
    // ...
  ];
}
  `;

  protected readonly themedSnippet = `
import { Component } from '@angular/core';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { NgScrollbarModule } from 'ngx-scrollbar';

@Component({
  selector: 'app-scroll-area-example-themed',
  imports: [HlmScrollAreaImports, NgScrollbarModule],
  template: \`
    <div class="grid md:grid-cols-2 gap-8">
      <ng-scrollbar hlm class="h-48 rounded-lg border-blue-200 bg-blue-50/20 dark:border-blue-900/50">
        <!-- Content -->
      </ng-scrollbar>

      <ng-scrollbar hlm class="h-48 rounded-lg border-green-200 bg-green-50/20 dark:border-green-900/50">
        <!-- Content -->
      </ng-scrollbar>
    </div>
  \`,
})
export class ScrollAreaExampleThemed {}
  `;
}
