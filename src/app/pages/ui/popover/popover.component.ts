import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { PopoverExampleDefault } from './popover-example-default';
import { PopoverExampleColors } from './popover-example-colors';
import { PopoverExampleForm } from './popover-example-form';

@Component({
  selector: 'app-popover',
  imports: [
    Tabs,
    Code,
    CodePreview,
    PopoverExampleDefault,
    PopoverExampleColors,
    PopoverExampleForm,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Popover</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          Displays rich content in a portal, triggered by a button.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The Popover component is built with the help of
          <a
            href="https://material.angular.dev/cdk/overlay/overview"
            target="_blank"
            class="text-primary hover:underline"
            >Overlay from Material CDK</a
          >
          and provides a flexible way to display complex content that appears when a trigger element
          is activated.
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the popover component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui popover" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui popover" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <app-code [code]="usageSnippet" fileName="popover-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">A basic popover for setting dimensions.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-popover-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="popover-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Colors -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Themed Variants</h3>
        <p class="text-sm text-muted-foreground">
          Showcase semantic colors for different contexts like info, success, and danger.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-popover-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="popover-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- Form -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Form & Rich Content</h3>
        <p class="text-sm text-muted-foreground">
          A more complex example including icons, labels, and action buttons.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-popover-example-form />
          </div>
          <app-code secondTab [code]="formSnippet" fileName="popover-example-form.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The Popover directives provide the spartan/ui styling and behavior.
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
                  <td class="py-3 font-mono">HlmPopover</td>
                  <td class="py-3 font-mono">hlm-popover</td>
                  <td class="py-3 text-muted-foreground">Main popover container.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmPopoverTrigger</td>
                  <td class="py-3 font-mono">[hlmPopoverTrigger]</td>
                  <td class="py-3 text-muted-foreground">Directive for the trigger element.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmPopoverContent</td>
                  <td class="py-3 font-mono">hlm-popover-content</td>
                  <td class="py-3 text-muted-foreground">The content displayed in the portal.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmPopoverPortal</td>
                  <td class="py-3 font-mono">*hlmPopoverPortal</td>
                  <td class="py-3 text-muted-foreground">
                    Structural directive for the content portal.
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
export class PopoverComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Popover Component – UI Components',
      description:
        'Displays rich content in a portal, triggered by a button. Learn how to use popovers for forms, themed variants, and informational callouts.',
    });
  }
  protected readonly usageSnippet = `
import { HlmPopoverImports } from '@spartan-ng/helm/popover';

@Component({
  imports: [HlmPopoverImports],
  template: \`
    <hlm-popover>
      <button hlmPopoverTrigger hlmBtn>Open</button>
      <hlm-popover-content *hlmPopoverPortal="let ctx">
        Content goes here
      </hlm-popover-content>
    </hlm-popover>
  \`,
})
export class MyComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmPopoverImports } from '@spartan-ng/helm/popover';

@Component({
  selector: 'app-popover-example-default',
  imports: [HlmPopoverImports, HlmButton, HlmLabel, HlmInput],
  template: \`
    <hlm-popover sideOffset="5">
      <button hlmPopoverTrigger hlmBtn variant="outline">Open Popover</button>
      <hlm-popover-content class="grid w-80 gap-4" *hlmPopoverPortal="let ctx">
        <div class="space-y-2">
          <h4 class="leading-none font-medium">Dimensions</h4>
          <p class="text-muted-foreground text-sm">Set the dimensions for the layer.</p>
        </div>
        <div class="grid gap-2">
          <div class="grid grid-cols-3 items-center gap-4">
            <label hlmLabel for="width">Width</label>
            <input hlmInput id="width" value="100%" class="col-span-2 h-8" />
          </div>
        </div>
      </hlm-popover-content>
    </hlm-popover>
  \`,
})
export class PopoverExampleDefault {}
  `;

  protected readonly colorsSnippet = `
import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmPopoverImports } from '@spartan-ng/helm/popover';

@Component({
  selector: 'app-popover-example-colors',
  imports: [HlmPopoverImports, HlmButton],
  template: \`
    <hlm-popover sideOffset="5">
      <button hlmPopoverTrigger hlmBtn class="bg-blue-600 text-white">System Info</button>
      <hlm-popover-content class="w-80 border-blue-200 bg-blue-50/50" *hlmPopoverPortal="let ctx">
        <div class="space-y-2 text-blue-900">
          <h4 class="font-bold">Server Status: Online</h4>
          <p class="text-sm italic">All systems are operational.</p>
        </div>
      </hlm-popover-content>
    </hlm-popover>
  \`,
})
export class PopoverExampleColors {}
  `;

  protected readonly formSnippet = `
import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmPopoverImports } from '@spartan-ng/helm/popover';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideUser, lucideMail, lucideCheck } from '@ng-icons/lucide';

@Component({
  selector: 'app-popover-example-form',
  imports: [HlmPopoverImports, HlmButton, HlmLabel, HlmInput, NgIcon],
  providers: [provideIcons({ lucideUser, lucideMail, lucideCheck })],
  template: \`
    <hlm-popover sideOffset="5">
      <button hlmPopoverTrigger hlmBtn variant="outline" class="gap-2">
        <ng-icon hlm name="lucideUser" size="sm" />
        Edit Profile
      </button>
      <hlm-popover-content class="w-96" *hlmPopoverPortal="let ctx">
        <div class="grid gap-4">
          <h4 class="font-bold text-blue-600">Profile Settings</h4>
          <div class="grid gap-4 border-y py-4">
            <div class="grid grid-cols-4 items-center gap-4">
              <label hlmLabel for="popover-username" class="text-right text-xs">Username</label>
              <input hlmInput id="popover-username" value="@spartan_king" class="col-span-3 h-8" />
            </div>
          </div>
          <button hlmBtn size="sm" class="bg-blue-600 self-end">Save Changes</button>
        </div>
      </hlm-popover-content>
    </hlm-popover>
  \`,
})
export class PopoverExampleForm {}
  `;
}
