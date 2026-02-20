import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { SheetExampleDefault } from './sheet-example-default';
import { SheetExampleSide } from './sheet-example-side';
import { SheetExampleSize } from './sheet-example-size';
import { SheetExampleClose } from './sheet-example-close';
import { SheetExampleColors } from './sheet-example-colors';

@Component({
  selector: 'app-sheet',
  imports: [
    Tabs,
    Code,
    CodePreview,
    SheetExampleDefault,
    SheetExampleSide,
    SheetExampleSize,
    SheetExampleClose,
    SheetExampleColors,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Sheet</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          Extends the Dialog component to display content that complements the main content of the
          screen.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          Sheet is a specialized dialog that slides out from the edges of the screen. It is commonly
          used for mobile navigation menus, profile settings, or filters that shouldn't take up
          space on the main screen.
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the sheet component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui sheet" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui sheet" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <app-code [code]="usageSnippet" fileName="sheet-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">A classic sheet that slides from the right.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sheet-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="sheet-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Sides -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="examples__side">Sides</h3>
        <p class="text-sm text-muted-foreground">
          Use the <code>side</code> property to specify which edge of the screen the sheet should
          appear from.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sheet-example-side />
          </div>
          <app-code secondTab [code]="sideSnippet" fileName="sheet-example-side.ts" />
        </app-tabs>
      </section>

      <!-- Size -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="examples__size">Size</h3>
        <p class="text-sm text-muted-foreground">
          Adjust the size of the sheet by adding CSS classes to the content.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sheet-example-size />
          </div>
          <app-code secondTab [code]="sizeSnippet" fileName="sheet-example-size.ts" />
        </app-tabs>
      </section>

      <!-- Close Methods -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="examples__close">Close Methods</h3>
        <p class="text-sm text-muted-foreground">Demonstrates different ways to close the sheet.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sheet-example-close />
          </div>
          <app-code secondTab [code]="closeSnippet" fileName="sheet-example-close.ts" />
        </app-tabs>
      </section>

      <!-- Themed Variants -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="examples__colors">
          Themed Variants
        </h3>
        <p class="text-sm text-muted-foreground">
          Apply custom colors and borders to match semantic contexts.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-sheet-example-colors />
          </div>
          <app-code secondTab [code]="colorsSnippet" fileName="sheet-example-colors.ts" />
        </app-tabs>
      </section>

      <!-- Brain API -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="brn-api">Brain API</h3>
        <div class="space-y-6">
          <div>
            <h4 class="text-sm font-bold mb-2">BrnSheet</h4>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-sm border-collapse">
                <thead>
                  <tr class="border-b">
                    <th class="py-2 pr-4 font-semibold">Selector</th>
                    <th class="py-2 px-4 font-semibold">Inputs</th>
                    <th class="py-2 pl-4 font-semibold">ExportAs</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="border-b border-muted/50">
                    <td class="py-2 pr-4 font-mono text-xs">[brnSheet], brn-sheet</td>
                    <td class="py-2 px-4 text-xs font-mono">
                      side: 'top' | 'bottom' | 'left' | 'right' (default: 'top')
                    </td>
                    <td class="py-2 pl-4 font-mono text-xs">brnSheet</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h4 class="text-sm font-bold mb-2">BrnSheetTrigger</h4>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-sm border-collapse">
                <thead>
                  <tr class="border-b">
                    <th class="py-2 pr-4 font-semibold">Selector</th>
                    <th class="py-2 px-4 font-semibold">Inputs</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="border-b border-muted/50">
                    <td class="py-2 pr-4 font-mono text-xs">button[brnSheetTrigger]</td>
                    <td class="py-2 px-4 text-xs font-mono">
                      side: 'top' | 'bottom' | 'left' | 'right' | undefined
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <!-- Helm API -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="hlm-api">Helm API</h3>
        <div class="space-y-6">
          <div>
            <h4 class="text-sm font-bold mb-2">HlmSheetContent</h4>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-sm border-collapse">
                <thead>
                  <tr class="border-b">
                    <th class="py-2 pr-4 font-semibold">Selector</th>
                    <th class="py-2 px-4 font-semibold">Inputs</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="border-b border-muted/50">
                    <td class="py-2 pr-4 font-mono text-xs">hlm-sheet-content</td>
                    <td class="py-2 px-4 text-xs font-mono">
                      showCloseButton: boolean (default: true)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p class="text-xs italic text-muted-foreground">
            Note: Helm API consists of various components (hlm-sheet-header, hlm-sheet-footer,
            hlmSheetTitle, etc.) that provide the Spartan UI design system styling.
          </p>
        </div>
      </section>
    </div>
  `,
})
export class SheetComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Sheet Component – UI Components',
      description:
        'A specialized dialog that slides out from the edges of the screen. Learn how to use sheets for side navigation, profile settings, and more.',
    });
  }
  protected readonly usageSnippet = `
import { HlmSheetImports } from '@spartan-ng/helm/sheet';

@Component({
  imports: [HlmSheetImports],
  template: \`
    <hlm-sheet>
      <button hlmSheetTrigger hlmBtn variant="outline">Open</button>
      <hlm-sheet-content *hlmSheetPortal="let ctx">
        <hlm-sheet-header>
          <h3 hlmSheetTitle>Edit Profile</h3>
          <p hlmSheetDescription>Make changes to your profile here.</p>
        </hlm-sheet-header>
      </hlm-sheet-content>
    </hlm-sheet>
  \`
})
export class MyComponent {}
`;

  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucideUser, lucideMail, lucideSave } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmSheetImports } from '@spartan-ng/helm/sheet';
import { NgIcon } from '@ng-icons/core';

@Component({
  selector: 'app-sheet-example-default',
  imports: [HlmSheetImports, HlmButton, HlmInput, HlmLabel, NgIcon],
  providers: [provideIcons({ lucideUser, lucideMail, lucideSave })],
  template: \`
    <hlm-sheet side="right">
      <button hlmSheetTrigger hlmBtn variant="outline">Edit Profile</button>
      <hlm-sheet-content *hlmSheetPortal="let ctx">
        <hlm-sheet-header>
          <h3 hlmSheetTitle>Edit Profile</h3>
          <p hlmSheetDescription>Make changes to your profile here. Click save when you're done.</p>
        </hlm-sheet-header>
        <div class="grid gap-4 py-4">
          <div class="grid gap-2">
            <label hlmLabel for="name">Name</label>
            <input hlmInput id="name" value="Pedro Duarte" />
          </div>
          <div class="grid gap-2">
            <label hlmLabel for="username">Username</label>
            <input hlmInput id="username" value="@peduarte" />
          </div>
        </div>
        <hlm-sheet-footer>
          <button hlmBtn type="submit">Save Changes</button>
        </hlm-sheet-footer>
      </hlm-sheet-content>
    </hlm-sheet>
  \`,
})
export class SheetExampleDefault {}
`;

  protected readonly sideSnippet = `
import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmSheetImports } from '@spartan-ng/helm/sheet';

@Component({
  selector: 'app-sheet-example-side',
  imports: [HlmSheetImports, HlmButton],
  template: \`
    <div class="grid grid-cols-2 gap-4 max-w-sm">
      <hlm-sheet><button hlmSheetTrigger side="top" hlmBtn variant="outline">Top</button>...</hlm-sheet>
      <hlm-sheet><button hlmSheetTrigger side="bottom" hlmBtn variant="outline">Bottom</button>...</hlm-sheet>
      <hlm-sheet><button hlmSheetTrigger side="left" hlmBtn variant="outline">Left</button>...</hlm-sheet>
      <hlm-sheet><button hlmSheetTrigger side="right" hlmBtn variant="outline">Right</button>...</hlm-sheet>
    </div>
  \`,
})
export class SheetExampleSide {}
`;

  protected readonly sizeSnippet = `
<hlm-sheet side="right">
  <button hlmSheetTrigger hlmBtn variant="outline">Wide Sheet</button>
  <hlm-sheet-content *hlmSheetPortal="let ctx" class="w-[400px] sm:w-[540px] sm:max-w-none">
    <hlm-sheet-header>
      <h3 hlmSheetTitle>Custom Size</h3>
    </hlm-sheet-header>
  </hlm-sheet-content>
</hlm-sheet>
`;

  protected readonly closeSnippet = `
import { Component, viewChild } from '@angular/core';
import { BrnSheet } from '@spartan-ng/brain/sheet';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmSheetImports } from '@spartan-ng/helm/sheet';

@Component({
  selector: 'app-sheet-example-close',
  imports: [HlmSheetImports, HlmButton],
  template: \`
    <hlm-sheet #sheetRef side="right">
      <button hlmSheetTrigger hlmBtn variant="outline">Open</button>
      <hlm-sheet-content *hlmSheetPortal="let ctx">
        <button hlmBtn hlmSheetClose variant="secondary">Close via Directive</button>
        <button hlmBtn (click)="sheetRef.close({})">Close via Ref</button>
        <button hlmBtn (click)="closeViaService()">Close via ViewChild</button>
      </hlm-sheet-content>
    </hlm-sheet>
  \`,
})
export class SheetExampleClose {
  public readonly sheetReference = viewChild(BrnSheet);
  closeViaService() { this.sheetReference()?.close({}); }
}
`;

  protected readonly colorsSnippet = `
<hlm-sheet side="right">
  <button hlmSheetTrigger hlmBtn variant="outline" class="border-blue-500 text-blue-600">Blue</button>
  <hlm-sheet-content *hlmSheetPortal="let ctx" class="border-l-blue-500 border-l-4">
    <hlm-sheet-header>
      <h3 hlmSheetTitle class="text-blue-700">Analytics</h3>
    </hlm-sheet-header>
  </hlm-sheet-content>
</hlm-sheet>
`;
}
