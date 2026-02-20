import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { InputOtpExampleDefault } from './input-otp-example-default';
import { InputOtpExampleForm } from './input-otp-example-form';

import defaultExampleRaw from './input-otp-example-default.ts?raw' with {
  loader: 'text',
};
import formExampleRaw from './input-otp-example-form.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-input-otp',
  standalone: true,
  imports: [Tabs, CodePreview, Code, InputOtpExampleDefault, InputOtpExampleForm],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Input OTP</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Accessible one-time password component with copy-paste support and customizable slot
          styling.
        </p>
      </div>

      <p class="leading-7 [&:not(:first-child)]:mt-6">
        The Input OTP component provides a user-friendly way to collect verification codes. It
        supports automatic focus management, masking, and seamless copy-paste integration.
      </p>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default OTP</h3>
        <p class="text-sm text-muted-foreground">
          A standard 6-digit configuration using groups and a separator for better readability.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-otp-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="input-otp-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Form -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Reactive Forms</h3>
        <p class="text-sm text-muted-foreground text-blue-600 dark:text-blue-400 font-medium">
          Enhanced integration with Angular Reactive Forms, including state feedback and custom
          paste logic.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-input-otp-example-form />
          </div>
          <app-code secondTab [code]="formSnippet" fileName="input-otp-example-form.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui input-otp'" language="sh" />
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

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Animation
          </h4>
          <p class="text-sm text-muted-foreground italic">
            Ensure you have the following caret animation in your global styles (e.g., styles.css):
          </p>
          <app-code [code]="animationSnippet" language="css" />
        </div>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <!-- Brain API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API (Functional)</h4>
          <p class="text-sm text-muted-foreground">
            The functional logic provided by <code>BrnInputOtp</code>.
          </p>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Prop</th>
                  <th class="py-2 font-semibold">Type</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">maxLength</td>
                  <td class="py-3">number</td>
                  <td class="py-3">The length of the one-time password.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">disabled</td>
                  <td class="py-3">boolean</td>
                  <td class="py-3">Whether the component is disabled.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">transformPaste</td>
                  <td class="py-3">func</td>
                  <td class="py-3">A function to transform pasted text (e.g., removing dashes).</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">(completed)</td>
                  <td class="py-3">EventEmitter</td>
                  <td class="py-3">Emitted when the OTP reaches the maxLength.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Helm API -->
        <div class="space-y-4 mt-8">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API (Styling)</h4>
          <p class="text-sm text-muted-foreground">
            The helm directives provide the default spartan/ui styling.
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
                  <td class="py-3 font-mono">HlmInputOtp</td>
                  <td class="py-3 font-mono">[hlmInputOtp]</td>
                  <td class="py-3">Root styling for the OTP component.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmInputOtpGroup</td>
                  <td class="py-3 font-mono">[hlmInputOtpGroup]</td>
                  <td class="py-3">Groups multiple slots together.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmInputOtpSlot</td>
                  <td class="py-3 font-mono">hlm-input-otp-slot</td>
                  <td class="py-3">Renders an individual digit slot.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmInputOtpSeparator</td>
                  <td class="py-3 font-mono">hlm-input-otp-separator</td>
                  <td class="py-3">Decorative separator between groups.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class InputOtpComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Input OTP Component – UI Components',
      description:
        'A specialized input for One-Time Passwords (OTP). Learn how to use it with different lengths and validation patterns.',
    });
  }
  protected readonly defaultSnippet = defaultExampleRaw;
  protected readonly formSnippet = formExampleRaw;

  protected readonly importsSnippet = `
import { BrnInputOtp } from '@spartan-ng/brain/input-otp';
import {
  HlmInputOtp,
  HlmInputOtpGroup,
  HlmInputOtpSeparator,
  HlmInputOtpSlot
} from '@spartan-ng/helm/input-otp';
`;

  protected readonly skeletonSnippet = `
<brn-input-otp hlmInputOtp [maxLength]="6">
  <div hlmInputOtpGroup>
    <hlm-input-otp-slot index="0" />
    <hlm-input-otp-slot index="1" />
    <hlm-input-otp-slot index="2" />
  </div>
  <hlm-input-otp-separator />
  <div hlmInputOtpGroup>
    <hlm-input-otp-slot index="3" />
    <hlm-input-otp-slot index="4" />
    <hlm-input-otp-slot index="5" />
  </div>
</brn-input-otp>
`;

  protected readonly animationSnippet = `
@theme inline {
  --animate-caret-blink: caret-blink 1.25s ease-out infinite;
  @keyframes caret-blink {
    0%, 70%, 100% { opacity: 1; }
    20%, 50% { opacity: 0; }
  }
}
`;
}
