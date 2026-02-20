import { Component, inject } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucideSearch, lucidePlus, lucideArrowUp, lucideInfo, lucideCheck } from '@ng-icons/lucide';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { InputGroupExampleDefault } from './input-group-example-default';
import { InputGroupExampleButtonGroup } from './input-group-example-button-group';
import { InputGroupExampleButton } from './input-group-example-button';
import { InputGroupExampleCustomInput } from './input-group-example-custom-input';
import { InputGroupExampleDropdown } from './input-group-example-dropdown';
import { InputGroupExampleForm } from './input-group-example-form';
import { InputGroupExampleIcon } from './input-group-example-icon';
import { InputGroupExampleLabel } from './input-group-example-label';
import { InputGroupExampleSpinner } from './input-group-example-spinner';
import { InputGroupExampleText } from './input-group-example-text';
import { InputGroupExampleTooltip } from './input-group-example-tooltip';
import { InputGroupExampleTextarea } from './input-group-example-textarea';

import inputGroupDefaultSnippet from './input-group-example-default.ts?raw' with {
  loader: 'text',
};
import inputGroupButtonGroupSnippet from './input-group-example-button-group.ts?raw' with {
  loader: 'text',
};
import inputGroupButtonSnippet from './input-group-example-button.ts?raw' with {
  loader: 'text',
};
import inputGroupCustomInputSnippet from './input-group-example-custom-input.ts?raw' with {
  loader: 'text',
};
import inputGroupDropdownSnippet from './input-group-example-dropdown.ts?raw' with {
  loader: 'text',
};
import inputGroupFormSnippet from './input-group-example-form.ts?raw' with {
  loader: 'text',
};
import inputGroupIconSnippet from './input-group-example-icon.ts?raw' with {
  loader: 'text',
};
import inputGroupLabelSnippet from './input-group-example-label.ts?raw' with {
  loader: 'text',
};
import inputGroupSpinnerSnippet from './input-group-example-spinner.ts?raw' with {
  loader: 'text',
};
import inputGroupTextSnippet from './input-group-example-text.ts?raw' with {
  loader: 'text',
};
import inputGroupTooltipSnippet from './input-group-example-tooltip.ts?raw' with {
  loader: 'text',
};
import inputGroupTextareaSnippet from './input-group-example-textarea.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-input-group',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    InputGroupExampleDefault,
    InputGroupExampleButtonGroup,
    InputGroupExampleButton,
    InputGroupExampleCustomInput,
    InputGroupExampleDropdown,
    InputGroupExampleForm,
    InputGroupExampleIcon,
    InputGroupExampleLabel,
    InputGroupExampleSpinner,
    InputGroupExampleText,
    InputGroupExampleTooltip,
    InputGroupExampleTextarea,
  ],
  providers: [
    provideIcons({
      lucideSearch,
      lucidePlus,
      lucideArrowUp,
      lucideInfo,
      lucideCheck,
    }),
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Input Group</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          A flexible input group that combines inputs with addons, prefixes, and suffixes to improve
          usability. Built using modular directives for maximum flexibility.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default & Composition</h3>
        <p class="text-sm text-muted-foreground">
          Combine search icons, helper text, and status indicators with standard inputs.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-group-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="input-group-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Button Group -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Button Group Integration</h3>
        <p class="text-sm text-muted-foreground">
          Combine the input group with <code>hlmButtonGroup</code> for complex URL or path builders.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-group-example-button-group />
          </div>
          <app-code
            secondTab
            [code]="buttonGroupSnippet"
            fileName="input-group-example-button-group.ts"
          />
        </app-tabs>
      </section>

      <!-- Button Addons -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Action Buttons</h3>
        <p class="text-sm text-muted-foreground">
          Incorporate interactive buttons for actions like copying, favoriting, or triggering
          popovers.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-group-example-button />
          </div>
          <app-code secondTab [code]="buttonSnippet" fileName="input-group-example-button.ts" />
        </app-tabs>
      </section>

      <!-- Custom Input -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Custom Controls</h3>
        <p class="text-sm text-muted-foreground">
          Use custom controls like auto-resizing textareas within the input group.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-group-example-custom-input />
          </div>
          <app-code
            secondTab
            [code]="customInputSnippet"
            fileName="input-group-example-custom-input.ts"
          />
        </app-tabs>
      </section>

      <!-- Dropdown -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Dropdown Menus</h3>
        <p class="text-sm text-muted-foreground">
          Embed dropdown triggers directly into your input groups for filtering or extra options.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-group-example-dropdown />
          </div>
          <app-code secondTab [code]="dropdownSnippet" fileName="input-group-example-dropdown.ts" />
        </app-tabs>
      </section>

      <!-- Form -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Reactive Forms</h3>
        <p class="text-sm text-muted-foreground">
          Full integration with Angular Reactive Forms, including validation states and tooltips.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-group-example-form />
          </div>
          <app-code secondTab [code]="formSnippet" fileName="input-group-example-form.ts" />
        </app-tabs>
      </section>

      <!-- Icon -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Icon Decoration</h3>
        <p class="text-sm text-muted-foreground">
          Decorate your inputs with semantic icons to provide better visual context.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-group-example-icon />
          </div>
          <app-code secondTab [code]="iconSnippet" fileName="input-group-example-icon.ts" />
        </app-tabs>
      </section>

      <!-- Label -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Text Labels</h3>
        <p class="text-sm text-muted-foreground">
          Use <code>hlmLabel</code> inside addons for currency symbols, units, or prefixes.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-group-example-label />
          </div>
          <app-code secondTab [code]="labelSnippet" fileName="input-group-example-label.ts" />
        </app-tabs>
      </section>

      <!-- Spinner -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Loading States</h3>
        <p class="text-sm text-muted-foreground">
          Provide immediate feedback for async operations like searching or saving.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-group-example-spinner />
          </div>
          <app-code secondTab [code]="spinnerSnippet" fileName="input-group-example-spinner.ts" />
        </app-tabs>
      </section>

      <!-- Text Addon -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Text Addons</h3>
        <p class="text-sm text-muted-foreground">
          Add static text blocks as prefixes or suffixes using <code>hlmInputGroupText</code>.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-group-example-text />
          </div>
          <app-code secondTab [code]="textSnippet" fileName="input-group-example-text.ts" />
        </app-tabs>
      </section>

      <!-- Tooltip -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Helpful Tooltips</h3>
        <p class="text-sm text-muted-foreground">
          Add descriptive tooltips to buttons or icons for complex field requirements.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-group-example-tooltip />
          </div>
          <app-code secondTab [code]="tooltipSnippet" fileName="input-group-example-tooltip.ts" />
        </app-tabs>
      </section>

      <!-- Textarea -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Textarea & Chat Layout</h3>
        <p class="text-sm text-muted-foreground">
          Create advanced interaction zones like AI prompts or comment boxes using
          <code>hlmInputGroupTextarea</code>.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-group-example-textarea />
          </div>
          <app-code secondTab [code]="textareaSnippet" fileName="input-group-example-textarea.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>
        <p class="text-sm text-muted-foreground">
          The Input Group component consists of several directives that work together to create
          styled input layouts.
        </p>

        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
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
                  <td class="py-3 font-mono">HlmInputGroup</td>
                  <td class="py-3 font-mono">[hlmInputGroup]</td>
                  <td class="py-3">Main container that manages layout and focus states.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmInputGroupAddon</td>
                  <td class="py-3 font-mono">[hlmInputGroupAddon]</td>
                  <td class="py-3">
                    Container for addons. Supports
                    <code>align="inline-start | inline-end | block-start | block-end"</code>.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmInputGroupInput</td>
                  <td class="py-3 font-mono">[hlmInputGroupInput]</td>
                  <td class="py-3">Directive for the input element within the group.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmInputGroupText</td>
                  <td class="py-3 font-mono">[hlmInputGroupText]</td>
                  <td class="py-3">Styles text content inside an addon.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmInputGroupButton</td>
                  <td class="py-3 font-mono">[hlmInputGroupButton]</td>
                  <td class="py-3">Styles buttons within the group.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmInputGroupTextarea</td>
                  <td class="py-3 font-mono">[hlmInputGroupTextarea]</td>
                  <td class="py-3">Directive for textarea elements within the group.</td>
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
            1. Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui input-group'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            2. Imports
          </h4>
          <app-code [code]="importsSnippet" language="ts" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            3. Basic Skeleton
          </h4>
          <app-code [code]="skeletonSnippet" language="ts" />
        </div>
      </section>
    </div>
  `,
})
export class InputGroupComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Input Group Component – UI Components',
      description:
        'A compound component that combines inputs with buttons or other elements. Learn how to use it for search bars and complex form fields.',
    });
  }
  protected readonly defaultSnippet = inputGroupDefaultSnippet;
  protected readonly buttonGroupSnippet = inputGroupButtonGroupSnippet;
  protected readonly buttonSnippet = inputGroupButtonSnippet;
  protected readonly customInputSnippet = inputGroupCustomInputSnippet;
  protected readonly dropdownSnippet = inputGroupDropdownSnippet;
  protected readonly formSnippet = inputGroupFormSnippet;
  protected readonly iconSnippet = inputGroupIconSnippet;
  protected readonly labelSnippet = inputGroupLabelSnippet;
  protected readonly spinnerSnippet = inputGroupSpinnerSnippet;
  protected readonly textSnippet = inputGroupTextSnippet;
  protected readonly tooltipSnippet = inputGroupTooltipSnippet;
  protected readonly textareaSnippet = inputGroupTextareaSnippet;

  protected readonly importsSnippet = `
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
`;

  protected readonly skeletonSnippet = `
<div hlmInputGroup>
  <input hlmInputGroupInput placeholder="Search..." />
  <div hlmInputGroupAddon>
    <ng-icon hlm name="lucideSearch" />
  </div>
</div>
`;
}
