import { Component } from '@angular/core';
import { HlmItemImports } from '@spartan-ng/helm/item';
import { HlmSpinner } from '@spartan-ng/helm/spinner';

@Component({
  selector: 'app-spinner-example-default',
  standalone: true,
  imports: [HlmSpinner, HlmItemImports],
  template: `
    <div class="flex w-full max-w-xs flex-col gap-4 [--radius:1rem]">
      <div hlmItem variant="muted">
        <div hlmItemMedia>
          <hlm-spinner />
        </div>
        <div hlmItemContent>
          <div hlmItemTitle class="line-clamp-1">Processing payment...</div>
        </div>
        <div hlmItemContent>
          <span class="text-sm tabular-nums">$100.00</span>
        </div>
      </div>
    </div>
  `,
})
export class SpinnerExampleDefault {}
