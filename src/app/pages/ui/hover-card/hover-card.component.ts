import { Component, inject } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucideCalendar } from '@ng-icons/lucide';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { HoverCardExampleDefault } from './hover-card-example-default';
import { HoverCardExampleProfile } from './hover-card-example-profile';
import { HoverCardExampleInfo } from './hover-card-example-info';

import hoverCardDefaultSnippet from './hover-card-example-default.ts?raw' with {
  loader: 'text',
};
import hoverCardProfileSnippet from './hover-card-example-profile.ts?raw' with {
  loader: 'text',
};
import hoverCardInfoSnippet from './hover-card-example-info.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-hover-card',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    HoverCardExampleDefault,
    HoverCardExampleProfile,
    HoverCardExampleInfo,
  ],
  providers: [provideIcons({ lucideCalendar })],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Hover Card</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          For sighted users to preview content available behind a link. Triggered when the user
          hovers over an element.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          A basic hover card showing project information when hovering over a link.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-hover-card-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="hover-card-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Profile -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Rich Profile Preview</h3>
        <p class="text-sm text-muted-foreground">
          A more complex layout with avatars, action buttons, and social stats.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-hover-card-example-profile />
          </div>
          <app-code secondTab [code]="profileSnippet" fileName="hover-card-example-profile.ts" />
        </app-tabs>
      </section>

      <!-- Information -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Contextual Info</h3>
        <p class="text-sm text-muted-foreground">
          Use hover cards to provide additional context or policy details without cluttering the UI.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-hover-card-example-info />
          </div>
          <app-code secondTab [code]="infoSnippet" fileName="hover-card-example-info.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            The hover card logic is powered by the <code>BrnHoverCard</code> directives.
          </p>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Inputs / Outputs</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnHoverCard</td>
                  <td class="py-3 font-mono">brn-hover-card</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>openDelay: number (Default: 700)</code></li>
                      <li><code>closeDelay: number (Default: 300)</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnHoverCardTrigger</td>
                  <td class="py-3 font-mono">[brnHoverCardTrigger]</td>
                  <td class="py-3">Element that triggers the hover card.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="space-y-4 mt-8">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Component</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmHoverCardContent</td>
                  <td class="py-3 font-mono">hlm-hover-card-content</td>
                  <td class="py-3">Styled container for the card's content.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui hover-card'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Imports
          </h4>
          <app-code [code]="importsSnippet" language="ts" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Basic Skeleton
          </h4>
          <app-code [code]="skeletonSnippet" language="ts" />
        </div>
      </section>
    </div>
  `,
})
export class HoverCardComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Hover Card Component – UI Components',
      description:
        'A card that appears when the user hovers over an element. Learn how to use it for profiles and additional information with a delay.',
    });
  }
  protected readonly defaultSnippet = hoverCardDefaultSnippet;
  protected readonly profileSnippet = hoverCardProfileSnippet;
  protected readonly infoSnippet = hoverCardInfoSnippet;

  protected readonly importsSnippet = `
import { HlmHoverCardImports } from '@spartan-ng/helm/hover-card';
`;

  protected readonly skeletonSnippet = `
<hlm-hover-card>
  <button hlmHoverCardTrigger hlmBtn variant="link">Hover me</button>
  <hlm-hover-card-content *hlmHoverCardPortal>
    Your content here.
  </hlm-hover-card-content>
</hlm-hover-card>
`;
}
