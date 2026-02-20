import { Component, inject } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import {
  lucideChevronRight,
  lucideCopy,
  lucideDownload,
  lucideEdit,
  lucideShare,
  lucideTrash,
} from '@ng-icons/lucide';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { ContextMenuExampleDefault } from './context-menu-example-default';
import { ContextMenuExampleIcons } from './context-menu-example-icons';
import { ContextMenuExampleState } from './context-menu-example-state';

@Component({
  selector: 'app-context-menu',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    ContextMenuExampleDefault,
    ContextMenuExampleIcons,
    ContextMenuExampleState,
  ],
  providers: [
    provideIcons({
      lucideChevronRight,
      lucideCopy,
      lucideDownload,
      lucideEdit,
      lucideShare,
      lucideTrash,
    }),
  ],
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Context Menu</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          Displays a menu to the user — such as a set of actions or functions — triggered by a right
          click.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          Context Menu is built with the help of
          <a
            href="https://material.angular.dev/cdk/menu/overview"
            target="_blank"
            class="text-primary hover:underline"
            >Menu from Material CDK</a
          >
          and provides a flexible way to offer context-specific actions.
        </p>
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          A simple context menu with standard actions and shortcuts.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-context-menu-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="context-menu-example-default.ts" />
        </app-tabs>
      </section>

      <!-- With Icons -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">With Icons & Colors</h3>
        <p class="text-sm text-muted-foreground">
          Use icons and colors (like destructive for delete actions) to improve user guidance.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-context-menu-example-icons />
          </div>
          <app-code secondTab [code]="iconsSnippet" fileName="context-menu-example-icons.ts" />
        </app-tabs>
      </section>

      <!-- Stateful -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Stateful</h3>
        <p class="text-sm text-muted-foreground">
          Use radio items or checkboxes within the menu to control state directly.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-context-menu-example-state />
          </div>
          <app-code secondTab [code]="stateSnippet" fileName="context-menu-example-state.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The Helm directives provide the spartan/ui styling for the context menu.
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
                  <td class="py-3 font-mono">HlmContextMenuTrigger</td>
                  <td class="py-3 font-mono">[hlmContextMenuTrigger]</td>
                  <td class="py-3">
                    The trigger that opens the menu on right-click.
                    <br />
                    <span class="text-xs text-muted-foreground"
                      >Inputs: <code>disabled: boolean</code>,
                      <code>hlmContextMenuTriggerData: any</code></span
                    >
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmDropdownMenu</td>
                  <td class="py-3 font-mono">hlm-dropdown-menu</td>
                  <td class="py-3">The main container for the menu.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmDropdownMenuItem</td>
                  <td class="py-3 font-mono">[hlmDropdownMenuItem]</td>
                  <td class="py-3">A single menu item.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmDropdownMenuSeparator</td>
                  <td class="py-3 font-mono">hlm-dropdown-menu-separator</td>
                  <td class="py-3">Separator line between menu groups.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmDropdownMenuShortcut</td>
                  <td class="py-3 font-mono">hlm-dropdown-menu-shortcut</td>
                  <td class="py-3">Display of keyboard shortcuts.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'npx nx g @spartan-ng/cli:ui context-menu'" language="sh" />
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
export class ContextMenuComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Context Menu Component – UI Components',
      description:
        'Displays a menu located at the pointer, triggered by a right-click or long-press. Learn how to use icons, submenus, and menu item states.',
    });
  }
  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { HlmContextMenuImports } from '@spartan-ng/helm/context-menu';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';

@Component({
  selector: 'app-context-menu-example-default',
  standalone: true,
  imports: [HlmContextMenuImports, HlmDropdownMenuImports],
  template: \`
    <div
      [hlmContextMenuTrigger]="menu"
      align="start"
      side="right"
      class="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm"
    >
      Right click here
    </div>

    <ng-template #menu>
      <hlm-dropdown-menu class="w-64">
        <hlm-dropdown-menu-group>
          <button hlmDropdownMenuItem inset>
            Back
            <hlm-dropdown-menu-shortcut>⌘[</hlm-dropdown-menu-shortcut>
          </button>

          <button hlmDropdownMenuItem disabled inset>
            Forward
            <hlm-dropdown-menu-shortcut>⌘]</hlm-dropdown-menu-shortcut>
          </button>

          <button hlmDropdownMenuItem disabled inset>
            Reload
            <hlm-dropdown-menu-shortcut>⌘R</hlm-dropdown-menu-shortcut>
          </button>

          <button
            inset
            hlmDropdownMenuItem
            [hlmDropdownMenuTrigger]="moreTools"
            align="start"
            side="right"
          >
            More Tools
            <hlm-dropdown-menu-item-sub-indicator />
          </button>
        </hlm-dropdown-menu-group>

        <hlm-dropdown-menu-separator />

        <hlm-dropdown-menu-group>
          <button hlmDropdownMenuCheckbox checked>
            <hlm-dropdown-menu-checkbox-indicator />
            Show Bookmarks Bar
            <hlm-dropdown-menu-shortcut>⌘⇧B</hlm-dropdown-menu-shortcut>
          </button>
          <button hlmDropdownMenuCheckbox>
            <hlm-dropdown-menu-checkbox-indicator />
            Show Full URLs
          </button>
        </hlm-dropdown-menu-group>

        <hlm-dropdown-menu-separator />
        <hlm-dropdown-menu-label inset>People</hlm-dropdown-menu-label>
        <hlm-dropdown-menu-separator />
        <hlm-dropdown-menu-group>
          <button hlmDropdownMenuRadio checked>
            <hlm-dropdown-menu-radio-indicator />
            Pedro Duarte
          </button>
          <button hlmDropdownMenuRadio>
            <hlm-dropdown-menu-radio-indicator />
            Colm Tuite
          </button>
        </hlm-dropdown-menu-group>
      </hlm-dropdown-menu>
    </ng-template>

    <ng-template #moreTools>
      <hlm-dropdown-menu-sub class="w-48">
        <button hlmDropdownMenuItem>
          Save Page as...
          <hlm-dropdown-menu-shortcut>⇧⌘S</hlm-dropdown-menu-shortcut>
        </button>
        <button hlmDropdownMenuItem>Create Shortcut...</button>
        <button hlmDropdownMenuItem>Name Window...</button>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem>Developer Tools</button>
      </hlm-dropdown-menu-sub>
    </ng-template>
  \`,
})
export class ContextMenuExampleDefault {}
  `;

  protected readonly iconsSnippet = `
import { Component } from '@angular/core';
import { HlmContextMenuImports } from '@spartan-ng/helm/context-menu';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideCopy,
  lucideDownload,
  lucideEdit,
  lucideShare,
  lucideTrash,
  lucideUserPlus,
  lucideMail,
  lucideMessageSquare,
} from '@ng-icons/lucide';

@Component({
  selector: 'app-context-menu-example-icons',
  standalone: true,
  imports: [HlmContextMenuImports, HlmDropdownMenuImports, HlmIconImports, NgIcon],
  providers: [
    provideIcons({
      lucideCopy,
      lucideDownload,
      lucideEdit,
      lucideShare,
      lucideTrash,
      lucideUserPlus,
      lucideMail,
      lucideMessageSquare,
    }),
  ],
  template: \`
    <div
      [hlmContextMenuTrigger]="menu"
      align="start"
      side="right"
      class="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm"
    >
      Right click file
    </div>

    <ng-template #menu>
      <hlm-dropdown-menu class="w-64">
        <hlm-dropdown-menu-group>
          <button hlmDropdownMenuItem inset>
            <ng-icon name="lucideEdit" hlmMenuIcon />
            Edit
            <hlm-dropdown-menu-shortcut>⌘E</hlm-dropdown-menu-shortcut>
          </button>
          <button hlmDropdownMenuItem inset>
            <ng-icon name="lucideCopy" hlmMenuIcon />
            Copy
            <hlm-dropdown-menu-shortcut>⌘C</hlm-dropdown-menu-shortcut>
          </button>
          <button hlmDropdownMenuItem inset>
            <ng-icon name="lucideDownload" hlmMenuIcon />
            Download
            <hlm-dropdown-menu-shortcut>⌘D</hlm-dropdown-menu-shortcut>
          </button>
        </hlm-dropdown-menu-group>

        <hlm-dropdown-menu-separator />

        <hlm-dropdown-menu-group>
          <button hlmDropdownMenuItem inset [hlmDropdownMenuTrigger]="shareMenu">
            <ng-icon name="lucideShare" hlmMenuIcon />
            Share
            <hlm-dropdown-menu-item-sub-indicator />
          </button>
        </hlm-dropdown-menu-group>

        <hlm-dropdown-menu-separator />

        <button
          hlmDropdownMenuItem
          inset
          class="text-destructive focus:bg-destructive/10 focus:text-destructive"
        >
          <ng-icon name="lucideTrash" hlmMenuIcon />
          Delete
          <hlm-dropdown-menu-shortcut>⌘⌫</hlm-dropdown-menu-shortcut>
        </button>
      </hlm-dropdown-menu>
    </ng-template>

    <ng-template #shareMenu>
      <hlm-dropdown-menu-sub class="w-48">
        <button hlmDropdownMenuItem>
          <ng-icon name="lucideMail" hlmMenuIcon />
          Email
        </button>
        <button hlmDropdownMenuItem>
          <ng-icon name="lucideMessageSquare" hlmMenuIcon />
          Message
        </button>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem>
          <ng-icon name="lucideUserPlus" hlmMenuIcon />
          Invite person
        </button>
      </hlm-dropdown-menu-sub>
    </ng-template>
  \`,
})
export class ContextMenuExampleIcons {}
  `;

  protected readonly stateSnippet = `
import { Component, signal } from '@angular/core';
import { HlmContextMenuImports } from '@spartan-ng/helm/context-menu';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck, lucideCircle } from '@ng-icons/lucide';

@Component({
  selector: 'app-context-menu-example-state',
  standalone: true,
  imports: [HlmContextMenuImports, HlmDropdownMenuImports, HlmIconImports, NgIcon],
  providers: [provideIcons({ lucideCheck, lucideCircle })],
  template: \`
    <div
      align="start"
      side="right"
      [hlmContextMenuTriggerData]="{ $implicit: { data: 'Changes Saved' } }"
      [hlmContextMenuTrigger]="menu"
      class="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm"
    >
      Right click here
    </div>

    <div class="mt-4 text-center text-sm">
      Current Status:
      <span class="font-mono font-semibold">{{ _pastedContent() }}</span>
    </div>

    <ng-template #menu let-ctx>
      <hlm-dropdown-menu class="w-64">
        <hlm-dropdown-menu-group>
          <button (click)="_pastedContent.set(ctx.data)" inset hlmDropdownMenuItem>
            Save
            <hlm-dropdown-menu-shortcut>⌘S</hlm-dropdown-menu-shortcut>
          </button>
        </hlm-dropdown-menu-group>
        <button (click)="_pastedContent.set('Unsaved Changes')" inset hlmDropdownMenuItem>
          Back
          <hlm-dropdown-menu-shortcut>⌘[</hlm-dropdown-menu-shortcut>
        </button>

        <button disabled inset hlmDropdownMenuItem>
          Forward
          <hlm-dropdown-menu-shortcut>⌘]</hlm-dropdown-menu-shortcut>
        </button>

        <button disabled inset hlmDropdownMenuItem>
          Reload
          <hlm-dropdown-menu-shortcut>⌘R</hlm-dropdown-menu-shortcut>
        </button>
      </hlm-dropdown-menu>
    </ng-template>
  \`,
})
export class ContextMenuExampleState {
  protected readonly _pastedContent = signal('Unsaved Changes');
}
  `;

  protected readonly importsSnippet = `
import { HlmContextMenuImports } from '@spartan-ng/helm/context-menu';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
`;

  protected readonly skeletonSnippet = `
<div [hlmContextMenuTrigger]="menu">Right click here</div>

<ng-template #menu>
  <hlm-dropdown-menu>
    <hlm-dropdown-menu-group>
      <button hlmDropdownMenuItem>Profile</button>
      <button hlmDropdownMenuItem>Billing</button>
      <button hlmDropdownMenuItem>Team</button>
    </hlm-dropdown-menu-group>
  </hlm-dropdown-menu>
</ng-template>
`;
}
