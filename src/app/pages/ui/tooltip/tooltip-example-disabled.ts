import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmTooltipImports } from '@spartan-ng/helm/tooltip';

@Component({
  selector: 'app-tooltip-disabled',
  standalone: true,
  imports: [HlmButton, HlmTooltipImports],
  template: `
    <div class="flex flex-wrap items-center gap-4 py-8">
      <!-- Logic: Tooltip is not shown if button is directly disabled because of no hover events on disabled button -->
      <!-- Solution: Wrap disabled button in a div to catch the hover events -->

      <div hlmTooltip="You need admin permissions to delete this item.">
        <button hlmBtn variant="destructive" disabled>Delete Item</button>
      </div>

      <div hlmTooltip="This feature is coming soon!">
        <button hlmBtn variant="outline" disabled>Export to PDF</button>
      </div>

      <button hlmBtn variant="outline" [hlmTooltip]="'Simple tooltip'" [tooltipDisabled]="true">
        Disabled via Property
      </button>
    </div>
  `,
})
export class TooltipDisabledComponent {}
