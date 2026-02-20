import { Component } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucideInfo, lucideArrowRight, lucideShieldCheck } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmHoverCardImports } from '@spartan-ng/helm/hover-card';
import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-hover-card-example-info',
  standalone: true,
  imports: [HlmHoverCardImports, HlmButton, HlmIcon],
  providers: [provideIcons({ lucideInfo, lucideArrowRight, lucideShieldCheck })],
  template: `
    <div
      class="flex items-center space-x-2 p-4 rounded-lg bg-orange-50 dark:bg-orange-950/10 border border-orange-100 dark:border-orange-900 w-fit"
    >
      <span class="text-sm font-medium text-orange-900 dark:text-orange-100">Transaction Fee:</span>
      <span class="text-sm font-bold text-orange-700 dark:text-orange-300">$0.00</span>
      <hlm-hover-card>
        <button
          hlmBtn
          variant="ghost"
          size="icon"
          hlmHoverCardTrigger
          class="size-6 rounded-full bg-orange-100 text-orange-600 hover:text-orange-700 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:hover:bg-orange-900/50"
        >
          <ng-icon hlm name="lucideInfo" class="size-4" />
          <span class="sr-only">Fee Information</span>
        </button>
        <hlm-hover-card-content *hlmHoverCardPortal class="w-72 bg-white dark:bg-zinc-950">
          <div class="space-y-3">
            <div
              class="flex items-center space-x-2 text-orange-600 dark:text-orange-400 font-semibold text-sm border-b pb-2"
            >
              <ng-icon hlm name="lucideShieldCheck" class="size-4" />
              <span>Zero-Fee Policy</span>
            </div>
            <p class="text-xs text-muted-foreground leading-relaxed">
              We believe in transparent pricing. For all standard accounts, we waive transaction
              fees on domestic transfers up to $10,000 per month.
            </p>
            <button
              hlmBtn
              variant="link"
              size="sm"
              class="text-blue-600 dark:text-blue-400 p-0 h-auto text-xs group"
            >
              View detailed fee schedule
              <ng-icon
                hlm
                name="lucideArrowRight"
                class="ml-1 size-3 transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
        </hlm-hover-card-content>
      </hlm-hover-card>
    </div>
  `,
})
export class HoverCardExampleInfo {}
