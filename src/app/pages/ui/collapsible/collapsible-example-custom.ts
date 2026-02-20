import { Component } from '@angular/core';
import { HlmCollapsibleImports } from '@spartan-ng/helm/collapsible';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronsUpDown, lucidePlus, lucideMinus } from '@ng-icons/lucide';

@Component({
  selector: 'app-collapsible-example-custom',
  standalone: true,
  imports: [HlmCollapsibleImports, HlmButtonImports, HlmIconImports, NgIcon],
  providers: [provideIcons({ lucideChevronsUpDown, lucidePlus, lucideMinus })],
  template: `
    <div class="flex flex-col gap-4">
      <hlm-collapsible
        class="w-full max-w-sm rounded-lg border border-blue-200 bg-blue-50/30 p-4 dark:border-blue-900 dark:bg-blue-900/10"
      >
        <div class="flex items-center justify-between">
          <h4 class="text-sm font-semibold text-blue-900 dark:text-blue-100">
            Blue Theme Collapsible
          </h4>
          <button
            hlmCollapsibleTrigger
            hlmBtn
            variant="ghost"
            size="icon"
            class="size-8 text-blue-600"
          >
            <ng-icon name="lucideChevronsUpDown" />
          </button>
        </div>
        <hlm-collapsible-content class="mt-4 text-sm text-blue-700 dark:text-blue-300">
          This collapsible uses custom Tailwind CSS classes for a themed look.
        </hlm-collapsible-content>
      </hlm-collapsible>

      <hlm-collapsible
        class="w-full max-w-sm rounded-lg border border-green-200 bg-green-50/30 p-4 dark:border-green-900 dark:bg-green-900/10"
      >
        <div class="flex items-center justify-between">
          <h4 class="text-sm font-semibold text-green-900 dark:text-green-100">
            Success Theme with Custom Icons
          </h4>
          <button
            hlmCollapsibleTrigger
            hlmBtn
            variant="ghost"
            size="icon"
            class="group size-8 text-green-600"
          >
            <ng-icon name="lucidePlus" class="group-data-[state=open]:hidden" />
            <ng-icon name="lucideMinus" class="group-data-[state=closed]:hidden" />
          </button>
        </div>
        <hlm-collapsible-content class="mt-4 text-sm text-green-700 dark:text-green-300">
          You can easily toggle icons based on the <code>[data-state]</code> attribute.
        </hlm-collapsible-content>
      </hlm-collapsible>
    </div>
  `,
})
export class CollapsibleExampleCustom {}
