import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { SonnerExampleDefault } from './sonner-example-default';
import { SonnerExampleColors } from './sonner-example-colors';
import { SonnerExampleText } from './sonner-example-text';

import sonnerDefaultSnippet from './sonner-example-default.ts?raw' with {
  loader: 'text',
};
import sonnerColorsSnippet from './sonner-example-colors.ts?raw' with {
  loader: 'text',
};
import sonnerTextSnippet from './sonner-example-text.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-sonner',
  standalone: true,
  imports: [Tabs, Code, CodePreview, SonnerExampleDefault, SonnerExampleColors, SonnerExampleText],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Sonner</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          An opinionated toast component for Angular.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">The standard sonner toast component.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sonner-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="sonner-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Colors -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Colors & States</h3>
        <p class="text-sm text-muted-foreground">
          Sonner supports different toast types for success, info, warning, and error states.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sonner-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="sonner-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- Educational Examples -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Educational Examples</h3>
        <p class="text-sm text-muted-foreground">
          Examples showing how to use sonner for different content types with explanations.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sonner-example-text />
          </div>
          <app-code secondTab [code]="textSnippet" fileName="sonner-example-text.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui sonner'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Imports
          </h4>
          <app-code [code]="importsSnippet" language="ts" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Basic Usage
          </h4>
          <app-code [code]="usageSnippet" language="ts" />
        </div>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <!-- Helm API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The Helm component provides the spartan/ui styling for the toaster.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Component</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Inputs</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmToaster</td>
                  <td class="py-3 font-mono">hlm-toaster</td>
                  <td class="py-3">
                    Supports all inputs from <code>ngx-sonner</code>'s Toaster component.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Brain API -->
        <div class="space-y-4 mt-6">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            Sonner is built on top of <code>ngx-sonner</code>. You can use the
            <code>toast</code> function to trigger toasts.
          </p>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Function</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">toast(message, options?)</td>
                  <td class="py-3">Creates a default toast notification.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">toast.success(message, options?)</td>
                  <td class="py-3">Creates a success toast notification.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">toast.info(message, options?)</td>
                  <td class="py-3">Creates an info toast notification.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">toast.warning(message, options?)</td>
                  <td class="py-3">Creates a warning toast notification.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">toast.error(message, options?)</td>
                  <td class="py-3">Creates an error toast notification.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class SonnerComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Sonner Component – UI Components',
      description:
        'An opinionated toast component for Angular. Learn how to use Sonner for notifications, with custom colors and rich text support.',
    });
  }
  protected readonly defaultSnippet = sonnerDefaultSnippet;
  protected readonly colorsSnippet = sonnerColorsSnippet;
  protected readonly textSnippet = sonnerTextSnippet;

  protected readonly importsSnippet = `
import { toast } from 'ngx-sonner';
import { HlmToaster } from '@spartan-ng/helm/sonner';
`;

  protected readonly usageSnippet = `
<hlm-toaster />
<button hlmBtn (click)="toast('Hello World')">Show Toast</button>
`;
}
