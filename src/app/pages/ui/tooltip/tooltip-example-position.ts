import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmTooltipImports } from '@spartan-ng/helm/tooltip';

@Component({
  selector: 'app-tooltip-position',
  standalone: true,
  imports: [HlmButton, HlmTooltipImports],
  template: `
    <div class="flex flex-col items-center gap-4 py-8">
      <button hlmBtn variant="outline" hlmTooltip="Tooltip on top" position="top">Top</button>
      <div class="flex gap-4">
        <button hlmBtn variant="outline" hlmTooltip="Tooltip on left" position="left">Left</button>
        <button hlmBtn variant="outline" hlmTooltip="Tooltip on right" position="right">
          Right
        </button>
      </div>
      <button hlmBtn variant="outline" hlmTooltip="Tooltip on bottom" position="bottom">
        Bottom
      </button>
    </div>
  `,
})
export class TooltipPositionComponent {}
