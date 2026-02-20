import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { InputExampleDefault } from './input-example-default';
import { InputExampleFile } from './input-example-file';
import { InputExampleDisabled } from './input-example-disabled';
import { InputExampleLabel } from './input-example-label';
import { InputExampleButton } from './input-example-button';
import { InputExampleForm } from './input-example-form';
import { InputExampleColors } from './input-example-colors';

@Component({
  selector: 'app-input',
  imports: [
    Tabs,
    Code,
    CodePreview,
    InputExampleDefault,
    InputExampleFile,
    InputExampleDisabled,
    InputExampleLabel,
    InputExampleButton,
    InputExampleForm,
    InputExampleColors,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Input</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          Displays a form input field or a component with a distinct look that indicates its input
          capabilities.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The Input component is a fundamental UI element used to collect user data. It supports
          various types, including text, email, password, and file. It's designed to be highly
          accessible and styleable using Tailwind CSS classes.
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the input component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui input" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui input" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <app-code [code]="usageSnippet" fileName="input-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">A standard text input with a placeholder.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="input-example-default.ts" />
        </app-tabs>
      </section>

      <!-- File -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">File</h3>
        <p class="text-sm text-muted-foreground">Input type for uploading files.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-example-file />
          </div>
          <app-code secondTab [code]="fileSnippet" fileName="input-example-file.ts" />
        </app-tabs>
      </section>

      <!-- Disabled -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Disabled</h3>
        <p class="text-sm text-muted-foreground">An input field in a disabled state.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-example-disabled />
          </div>
          <app-code secondTab [code]="disabledSnippet" fileName="input-example-disabled.ts" />
        </app-tabs>
      </section>

      <!-- With Label -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">With Label</h3>
        <p class="text-sm text-muted-foreground">
          An input field paired with a label and additional descriptive text.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-example-label />
          </div>
          <app-code secondTab [code]="labelSnippet" fileName="input-example-label.ts" />
        </app-tabs>
      </section>

      <!-- With Button -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">With Button</h3>
        <p class="text-sm text-muted-foreground">
          An input field combined with a button, useful for search or newsletter signups.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-example-button />
          </div>
          <app-code secondTab [code]="buttonSnippet" fileName="input-example-button.ts" />
        </app-tabs>
      </section>

      <!-- Form -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Form Integration</h3>
        <p class="text-sm text-muted-foreground">
          Integrating with Reactive Forms and showing hints or error messages.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-example-form />
          </div>
          <app-code secondTab [code]="formSnippet" fileName="input-example-form.ts" />
        </app-tabs>
      </section>

      <!-- Colors -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Custom Colors & Focus Rings</h3>
        <p class="text-sm text-muted-foreground">
          Easily customize the focus ring and border colors using Tailwind CSS utility classes.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="input-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The HlmInput directive provides the styling for the input element.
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
                  <td class="py-3 font-mono">HlmInput</td>
                  <td class="py-3 font-mono">[hlmInput]</td>
                  <td class="py-3 text-muted-foreground">
                    Applies the spartan/ui styling to a native input element.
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
export class InputComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Input Component – UI Components',
      description:
        'Displays a form input field or a component that looks like a form field. Learn how to use it with labels, buttons, and reactive forms.',
    });
  }
  protected readonly usageSnippet = `
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  imports: [HlmInput],
  template: '<input hlmInput />',
})
export class MyComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-input-example-default',
  imports: [HlmInput],
  template: \`
    <input class="w-80" hlmInput type="email" placeholder="Email" />
  \`,
})
export class InputExampleDefault {}
  `;

  protected readonly fileSnippet = `
import { Component } from '@angular/core';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-input-example-file',
  imports: [HlmInput, HlmLabel],
  template: \`
    <div class="grid w-full max-w-sm items-center gap-3">
      <label hlmLabel for="picture">Upload file</label>
      <input hlmInput id="picture" type="file" />
      <p class="text-xs text-muted-foreground">Select a file from your computer to upload.</p>
    </div>
  \`,
})
export class InputExampleFile {}
  `;

  protected readonly disabledSnippet = `
import { Component } from '@angular/core';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-input-example-disabled',
  imports: [HlmInput],
  template: \`
    <div class="space-y-2">
      <input class="w-80" hlmInput disabled type="email" placeholder="Email (Disabled)" />
      <p class="text-xs text-muted-foreground italic text-destructive">
        This field is currently inactive.
      </p>
    </div>
  \`,
})
export class InputExampleDisabled {}
  `;

  protected readonly labelSnippet = `
import { Component } from '@angular/core';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-input-example-label',
  imports: [HlmInput, HlmLabel],
  template: \`
    <div class="grid w-full max-w-sm items-center gap-3 border p-4 rounded-lg bg-card shadow-sm">
      <label hlmLabel for="email-label" class="text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider text-xs">
        Your Email Address
      </label>
      <input hlmInput type="email" id="email-label" placeholder="jane.doe@example.com" />
      <p class="text-[10px] text-muted-foreground italic">We will never share your email with anyone else.</p>
    </div>
  \`,
})
export class InputExampleLabel {}
  `;

  protected readonly buttonSnippet = `
import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-input-example-button',
  imports: [HlmInput, HlmButton],
  template: \`
    <div class="flex flex-col gap-4">
      <div class="flex w-full max-w-sm items-center gap-2">
        <input class="w-80" hlmInput type="email" placeholder="Subscribe to newsletter..." />
        <button hlmBtn class="bg-blue-600 hover:bg-blue-700">Join Now</button>
      </div>
      <p class="text-xs text-muted-foreground italic">Join over 10,000 subscribers getting weekly updates.</p>
    </div>
  \`,
})
export class InputExampleButton {}
  `;

  protected readonly formSnippet = `
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmFormFieldImports } from '@spartan-ng/helm/form-field';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-input-example-form',
  imports: [
    HlmInput,
    HlmLabel,
    HlmButton,
    HlmFormFieldImports,
    ReactiveFormsModule,
  ],
  template: \`
    <form class="space-y-6 w-full max-w-sm bg-muted/30 p-6 rounded-xl border border-border" [formGroup]="form" (ngSubmit)="submit()">
      <div hlmFormField class="w-full">
        <label hlmLabel for="username" class="font-semibold">Display Name</label>
        <input hlmInput type="text" id="username" placeholder="e.g. spartan_01" formControlName="username" class="w-full" />
        <hlm-hint>This is your public identity on our platform.</hlm-hint>
        @if (form.get('username')?.invalid && form.get('username')?.touched) {
          <hlm-error>A username is required to continue.</hlm-error>
        }
      </div>
      <button hlmBtn type="submit" class="w-full bg-primary" [disabled]="form.invalid">Create Account</button>
    </form>
  \`,
})
export class InputExampleForm {
  private readonly _formBuilder = inject(FormBuilder);
  public form = this._formBuilder.group({
    username: [null, Validators.required],
  });

  submit() {
    if (this.form.valid) {
      console.log('Form Submitted:', this.form.value);
    }
  }
}
  `;

  protected readonly colorsSnippet = `
import { Component } from '@angular/core';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-input-example-colors',
  imports: [HlmInput, HlmLabel],
  template: \`
    <div class="grid w-full gap-8 md:grid-cols-2">
      <!-- Blue Focus -->
      <div class="grid w-full max-w-sm items-center gap-3">
        <label hlmLabel for="blue-input" class="text-blue-500 font-medium">Blue Focus Variant</label>
        <input hlmInput id="blue-input" placeholder="Focused with blue ring"
               class="focus-visible:ring-blue-500 border-blue-200 dark:border-blue-900" />
      </div>

      <!-- Green Focus -->
      <div class="grid w-full max-w-sm items-center gap-3">
        <label hlmLabel for="green-input" class="text-green-500 font-medium">Success Variant</label>
        <input hlmInput id="green-input" placeholder="Focused with green ring"
               class="focus-visible:ring-green-500 border-green-200 dark:border-green-900" />
      </div>

      <!-- Purple Focus -->
      <div class="grid w-full max-w-sm items-center gap-3">
        <label hlmLabel for="purple-input" class="text-purple-500 font-medium">Creative Variant</label>
        <input hlmInput id="purple-input" placeholder="Focused with purple ring"
               class="focus-visible:ring-purple-500 border-purple-200 dark:border-purple-900" />
      </div>

      <!-- Destructive -->
      <div class="grid w-full max-w-sm items-center gap-3">
        <label hlmLabel for="red-input" class="text-destructive font-medium">Error State</label>
        <input hlmInput id="red-input" placeholder="Validation error look"
               class="border-destructive focus-visible:ring-destructive text-destructive" />
      </div>
    </div>
  \`,
})
export class InputExampleColors {}
  `;
}
