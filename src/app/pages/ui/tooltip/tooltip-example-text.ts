import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmTooltipImports } from '@spartan-ng/helm/tooltip';
import { hlmP } from '@spartan-ng/helm/typography';

@Component({
  selector: 'app-tooltip-text',
  standalone: true,
  imports: [HlmButton, HlmTooltipImports],
  template: `
    <div class="flex flex-col gap-6 py-4">
      <div class="space-y-2">
        <h4 class="font-medium text-sm">User Experience (UX) Tip</h4>
        <p class="${hlmP} text-sm text-muted-foreground">
          Tooltips are great for explaining
          <code class="bg-muted px-1 rounded">Icon-only Buttons</code> or clarifying complex
          terminology.
        </p>
        <div class="flex gap-4 items-center">
          <button
            hlmBtn
            variant="outline"
            hlmTooltip="Force synchronizes data with the cloud server immediately."
          >
            Sync Now
          </button>
          <button
            hlmBtn
            variant="outline"
            hlmTooltip="Deletes your local cache to free up browser storage."
          >
            Clear Cache
          </button>
        </div>
      </div>

      <div class="space-y-2">
        <h4 class="font-medium text-sm">Accessibility Tip</h4>
        <p class="${hlmP} text-sm text-muted-foreground">
          Spartan Tooltips are ARIA-compliant. They ensure that screen readers can access the
          descriptive text linked to the host element.
        </p>
        <button hlmBtn variant="outline" hlmTooltip="Configure your advanced security settings.">
          Settings
        </button>
      </div>

      <div class="space-y-2">
        <h4 class="font-medium text-sm">Performance Optimization</h4>
        <p class="${hlmP} text-sm text-muted-foreground">
          Tooltips in this project use lazy rendering. The tooltip content is only added to the DOM
          when needed, keeping your initial page load light.
        </p>
      </div>
    </div>
  `,
})
export class TooltipTextComponent {}
