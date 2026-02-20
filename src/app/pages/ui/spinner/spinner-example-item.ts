import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmItemImports } from '@spartan-ng/helm/item';
import { HlmProgressImports } from '@spartan-ng/helm/progress';
import { HlmSpinner } from '@spartan-ng/helm/spinner';

@Component({
  selector: 'app-spinner-example-item',
  standalone: true,
  imports: [HlmSpinner, HlmItemImports, HlmButton, HlmProgressImports],
  template: `
    <div class="flex w-full max-w-md flex-col gap-4 [--radius:1rem]">
      <div hlmItem variant="outline">
        <div hlmItemMedia variant="icon">
          <hlm-spinner />
        </div>
        <div hlmItemContent>
          <div hlmItemTitle>Downloading...</div>
          <p hlmItemDescription>129 MB / 1000 MB</p>
        </div>
        <div hlmItemActions class="hidden sm:flex">
          <button hlmBtn variant="outline" size="sm">Cancel</button>
        </div>
        <div hlmItemFooter>
          <hlm-progress value="75">
            <div hlmProgressIndicator></div>
          </hlm-progress>
        </div>
      </div>
    </div>
  `,
})
export class SpinnerExampleItem {}
