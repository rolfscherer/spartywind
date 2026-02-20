import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmTooltipImports } from '@spartan-ng/helm/tooltip';

@Component({
  selector: 'app-tooltip-preview',
  standalone: true,
  imports: [HlmTooltipImports, HlmButton],
  template: `
    <button hlmTooltip="Add to library" hlmBtn variant="outline">Default Tooltip</button>
  `,
})
export class TooltipPreviewComponent {}

export const defaultImports = `
import { HlmTooltipImports } from '@spartan-ng/helm/tooltip';
`;

export const defaultSkeleton = `
<button hlmTooltip="Your tooltip text" hlmBtn variant="outline">Hover me</button>
`;
