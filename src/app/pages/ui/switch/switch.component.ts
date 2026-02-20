import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { SwitchExampleDefault } from './switch-example-default';
import { SwitchExampleForm } from './switch-example-form';
import { SwitchExampleColors } from './switch-example-colors';

import switchDefaultSnippet from './switch-example-default.ts?raw' with {
  loader: 'text',
};
import switchFormSnippet from './switch-example-form.ts?raw' with {
  loader: 'text',
};
import switchColorsSnippet from './switch-example-colors.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-switch',
  standalone: true,
  imports: [Tabs, Code, CodePreview, SwitchExampleDefault, SwitchExampleForm, SwitchExampleColors],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Switch</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A control that allows the user to toggle between checked and not checked.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">A basic switch component with a label.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-switch-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="switch-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Form -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Reactive Form</h3>
        <p class="text-sm text-muted-foreground">
          Switch integrated within an Angular Reactive Form.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-switch-example-form />
          </div>
          <app-code secondTab [code]="formSnippet" fileName="switch-example-form.ts" />
        </app-tabs>
      </section>

      <!-- Custom Colors -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Custom Colors</h3>
        <p class="text-sm text-muted-foreground">
          Applying custom Tailwind CSS classes to theme the switch's checked state.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-switch-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="switch-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <!-- Brain API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            The brain directives provide the functional logic and state management for the switch.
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
                  <td class="py-3 font-mono">BrnSwitch</td>
                  <td class="py-3 font-mono">brn-switch, [brnSwitch]</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>checked: boolean</code></li>
                      <li><code>disabled: boolean</code></li>
                      <li><code>required: boolean</code></li>
                      <li><code>checkedChange: EventEmitter&lt;boolean&gt;</code></li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Helm API -->
        <div class="space-y-4 mt-8">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The helm directives provide the default spartan/ui styling for the switch.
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
                  <td class="py-3 font-mono">HlmSwitch</td>
                  <td class="py-3 font-mono">hlm-switch</td>
                  <td class="py-3">Main container representing the switch track.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmSwitchThumb</td>
                  <td class="py-3 font-mono">brn-switch-thumb[hlm]</td>
                  <td class="py-3">The sliding thumb indicator.</td>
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
          <app-code [code]="'ng g @spartan-ng/cli:ui switch'" language="sh" />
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
export class SwitchComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Switch Component – UI Components',
      description:
        'A control that allows the user to toggle between checked and not checked. Learn how to use switches in forms and with different colors.',
    });
  }
  protected readonly defaultSnippet = switchDefaultSnippet;
  protected readonly formSnippet = switchFormSnippet;
  protected readonly colorsSnippet = switchColorsSnippet;

  protected readonly importsSnippet = `
import { HlmSwitch } from '@spartan-ng/helm/switch';
import { HlmLabel } from '@spartan-ng/helm/label';
`;

  protected readonly skeletonSnippet = `
<hlm-switch id="airplane-mode" />
<label hlmLabel for="airplane-mode">Airplane Mode</label>
`;
}
