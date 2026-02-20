import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { LabelExampleDefault } from './label-example-default';
import { LabelExampleColors } from './label-example-colors';
import { LabelExampleRequired } from './label-example-required';
import { LabelExampleInput } from './label-example-input';

@Component({
  selector: 'app-label',
  imports: [
    Tabs,
    Code,
    CodePreview,
    LabelExampleDefault,
    LabelExampleColors,
    LabelExampleRequired,
    LabelExampleInput,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Label</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          Gives the label a distinct look and provides accessibility for form controls.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The Label component is used to provide a caption for an item in a user interface. It is
          essential for accessibility, as it allows screen readers to describe the purpose of form
          elements. Spartan UI labels are designed to be clear, consistent, and easy to style.
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the label component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui label" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui label" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <app-code [code]="usageSnippet" fileName="label-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          A standard label used with a checkbox for interactive forms.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-label-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="label-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Input Group -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">With Input</h3>
        <p class="text-sm text-muted-foreground">
          Using labels with text inputs to create clear and structured forms.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-label-example-input />
          </div>
          <app-code secondTab [code]="inputSnippet" fileName="label-example-input.ts" />
        </app-tabs>
      </section>

      <!-- Required -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Required Fields</h3>
        <p class="text-sm text-muted-foreground">
          Indicate mandatory fields visually using markers like asterisks within the label.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-label-example-required />
          </div>
          <app-code secondTab [code]="requiredSnippet" fileName="label-example-required.ts" />
        </app-tabs>
      </section>

      <!-- Colors -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Variants & Colors</h3>
        <p class="text-sm text-muted-foreground">
          Apply semantic colors to labels to convey additional meaning (info, success, destructive).
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-label-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="label-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The HlmLabel directive provides the styling for the label element.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Class</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmLabel</td>
                  <td class="py-3 font-mono">[hlmLabel]</td>
                  <td class="py-3 text-muted-foreground">
                    Applies spartan/ui styling to a native label element.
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
export class LabelComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Label Component – UI Components',
      description:
        'Renders an accessible label associated with a form control. Explore how to use it with different colors, required indicators, and inputs.',
    });
  }
  protected readonly usageSnippet = `
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  imports: [HlmLabel],
  template: '<label hlmLabel for="input-id">Label Text</label>',
})
export class MyComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { HlmCheckbox } from '@spartan-ng/helm/checkbox';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-label-example-default',
  imports: [HlmLabel, HlmCheckbox],
  template: \`
    <div class="flex items-center space-x-3">
      <hlm-checkbox id="terms" />
      <label hlmLabel for="terms">Accept terms and conditions</label>
    </div>
  \`,
})
export class LabelExampleDefault {}
  `;

  protected readonly colorsSnippet = `
import { Component } from '@angular/core';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-label-example-colors',
  imports: [HlmLabel, HlmInput],
  template: \`
    <div class="flex flex-col gap-6">
      <div class="grid w-full max-w-sm items-center gap-1.5">
        <label hlmLabel for="email-blue" class="text-blue-600 dark:text-blue-400">Email (Blue)</label>
        <input hlmInput type="email" id="email-blue" placeholder="blue@example.com" class="border-blue-200 focus-visible:ring-blue-500" />
      </div>

      <div class="grid w-full max-w-sm items-center gap-1.5">
        <label hlmLabel for="email-green" class="text-green-600 dark:text-green-400">Success (Green)</label>
        <input hlmInput type="email" id="email-green" placeholder="green@example.com" class="border-green-200 focus-visible:ring-green-500" />
      </div>

      <div class="grid w-full max-w-sm items-center gap-1.5">
        <label hlmLabel for="email-amber" class="text-amber-600 dark:text-amber-400">Warning (Amber)</label>
        <input hlmInput type="email" id="email-amber" placeholder="amber@example.com" class="border-amber-200 focus-visible:ring-amber-500" />
      </div>

      <div class="grid w-full max-w-sm items-center gap-1.5">
        <label hlmLabel for="email-red" class="text-destructive">Destructive (Red)</label>
        <input hlmInput type="email" id="email-red" placeholder="red@example.com" class="border-destructive focus-visible:ring-destructive" />
      </div>
    </div>
  \`,
})
export class LabelExampleColors {}
`;

  protected readonly requiredSnippet = `
import { Component } from '@angular/core';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-label-example-required',
  imports: [HlmLabel, HlmInput],
  template: \`
    <div class="grid w-full max-w-sm items-center gap-2">
      <label hlmLabel for="email-required">
        Email Address <span class="text-destructive">*</span>
      </label>
      <input hlmInput type="email" id="email-required" placeholder="required@example.com" />
      <p class="text-xs text-muted-foreground">We need your email for account verification.</p>
    </div>
  \`,
})
export class LabelExampleRequired {}
  `;

  protected readonly inputSnippet = `
import { Component } from '@angular/core';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-label-example-input',
  imports: [HlmLabel, HlmInput],
  template: \`
    <div class="grid w-full max-w-sm items-center gap-2 border p-6 rounded-lg bg-card shadow-sm">
      <label hlmLabel for="username-label" class="font-bold text-primary">Username</label>
      <input hlmInput type="text" id="username-label" placeholder="spartan_warrior" />
      <p class="text-xs text-muted-foreground italic">Choose a unique username that represents you.</p>
    </div>
  \`,
})
export class LabelExampleInput {}
  `;
}
