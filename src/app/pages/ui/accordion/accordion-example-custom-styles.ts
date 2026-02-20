import { Component } from '@angular/core';
import { HlmAccordionImports } from '@spartan-ng/helm/accordion';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown } from '@ng-icons/lucide';

@Component({
  selector: 'app-accordion-example-custom-styles',
  standalone: true,
  imports: [HlmAccordionImports, HlmIconImports, NgIcon],
  providers: [provideIcons({ lucideChevronDown })],
  template: `
    <div class="w-full max-w-lg space-y-8">
      <!-- Blue Theme -->
      <div class="space-y-2">
        <h4 class="text-sm font-medium text-blue-600 dark:text-blue-400">Blue Theme</h4>
        <hlm-accordion class="w-full">
          <hlm-accordion-item class="border-blue-200 dark:border-blue-900">
            <h3 class="contents">
              <button
                hlmAccordionTrigger
                class="text-blue-700 hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200"
              >
                Customized Borders & Colors
                <ng-icon hlmAccIcon name="lucideChevronDown" class="text-blue-500" />
              </button>
            </h3>
            <hlm-accordion-content class="text-blue-600/80 dark:text-blue-400/80">
              You can easily theme the accordion using Tailwind CSS utility classes on the items,
              triggers, and content.
            </hlm-accordion-content>
          </hlm-accordion-item>
        </hlm-accordion>
      </div>

      <!-- Success Style -->
      <div class="space-y-2">
        <h4 class="text-sm font-medium text-green-600 dark:text-green-400">Success Style</h4>
        <hlm-accordion class="w-full">
          <hlm-accordion-item
            class="mb-2 rounded-lg border-b-0 border-green-200 bg-green-50/30 px-4 dark:border-green-900 dark:bg-green-900/10"
          >
            <h3 class="contents">
              <button
                hlmAccordionTrigger
                class="text-green-700 hover:no-underline dark:text-green-300"
              >
                <span>System Status: <span class="font-bold">Operational</span></span>
                <ng-icon hlmAccIcon name="lucideChevronDown" />
              </button>
            </h3>
            <hlm-accordion-content class="pb-4">
              All systems are running smoothly. No issues detected in the last 24 hours.
            </hlm-accordion-content>
          </hlm-accordion-item>
        </hlm-accordion>
      </div>
    </div>
  `,
})
export class AccordionExampleCustomStyles {}
