import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { CollapsibleExampleDefault } from './collapsible-example-default';
import { CollapsibleExampleAnimated } from './collapsible-example-animated';
import { CollapsibleExampleCustom } from './collapsible-example-custom';

import collapsibleDefaultSnippet from './collapsible-example-default.ts?raw' with {
  loader: 'text',
};
import collapsibleAnimatedSnippet from './collapsible-example-animated.ts?raw' with {
  loader: 'text',
};
import collapsibleCustomSnippet from './collapsible-example-custom.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-collapsible',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    CollapsibleExampleDefault,
    CollapsibleExampleAnimated,
    CollapsibleExampleCustom,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Collapsible</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          An interactive component which expands/collapses a content area.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard collapsible component.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-collapsible-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="collapsible-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Animated -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Animated</h3>
        <p class="text-sm text-muted-foreground">
          Use Tailwind CSS transitions to animate the expansion and collapse.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-collapsible-example-animated />
          </div>
          <app-code secondTab [code]="animatedSnippet" fileName="collapsible-example-animated.ts" />
        </app-tabs>
      </section>

      <!-- Custom Styles -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Custom Styles & Icons</h3>
        <p class="text-sm text-muted-foreground">
          Theme the collapsible using Tailwind utility classes and custom toggle icons.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-collapsible-example-custom />
          </div>
          <app-code secondTab [code]="customSnippet" fileName="collapsible-example-custom.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui collapsible'" language="sh" />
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

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <!-- Brain API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            The brain directives provide the functional logic and state management for the
            collapsible.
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
                  <td class="py-3 font-mono">BrnCollapsible</td>
                  <td class="py-3 font-mono">[brnCollapsible], brn-collapsible</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>expanded: boolean</code> (Model)</li>
                      <li><code>disabled: boolean</code></li>
                      <li><code>expandedChange: EventEmitter&lt;boolean&gt;</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnCollapsibleTrigger</td>
                  <td class="py-3 font-mono">button[brnCollapsibleTrigger]</td>
                  <td class="py-3">Functional trigger for toggling the collapsible state.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnCollapsibleContent</td>
                  <td class="py-3 font-mono">[brnCollapsibleContent]</td>
                  <td class="py-3">Container for the collapsible content.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Helm API -->
        <div class="space-y-4 mt-8">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The helm components provide the default spartan/ui styling.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Component / Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCollapsible</td>
                  <td class="py-3 font-mono">hlm-collapsible, [hlmCollapsible]</td>
                  <td class="py-3">Main styling container.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCollapsibleTrigger</td>
                  <td class="py-3 font-mono">button[hlmCollapsibleTrigger]</td>
                  <td class="py-3">Styled trigger button.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmCollapsibleContent</td>
                  <td class="py-3 font-mono">hlm-collapsible-content, [hlmCollapsibleContent]</td>
                  <td class="py-3">Styled content area. Handles <code>[data-state]</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class CollapsibleComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Collapsible Component – UI Components',
      description:
        'An interactive component which expands/collapses a content area. Learn how to use animated and custom styled collapsibles.',
    });
  }
  protected readonly defaultSnippet = collapsibleDefaultSnippet;
  protected readonly animatedSnippet = collapsibleAnimatedSnippet;
  protected readonly customSnippet = collapsibleCustomSnippet;

  protected readonly importsSnippet = `
import { HlmCollapsibleImports } from '@spartan-ng/helm/collapsible';
`;

  protected readonly skeletonSnippet = `
<hlm-collapsible>
  <button hlmCollapsibleTrigger>Can I use this in my project?</button>
  <hlm-collapsible-content>
    Yes. Free to use for personal and commercial projects.
  </hlm-collapsible-content>
</hlm-collapsible>
`;
}
