import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmSpinner } from '@spartan-ng/helm/spinner';

@Component({
  selector: 'app-spinner-example-button',
  standalone: true,
  imports: [HlmSpinner, HlmButton],
  template: `
    <div class="flex flex-wrap items-center gap-4">
      <button hlmBtn size="sm" disabled>
        <hlm-spinner class="mr-2" />
        Loading...
      </button>
      <button hlmBtn variant="outline" size="sm" disabled>
        <hlm-spinner class="mr-2" />
        Please wait
      </button>
      <button hlmBtn variant="secondary" size="sm" disabled>
        <hlm-spinner class="mr-2" />
        Processing
      </button>
      <button hlmBtn variant="destructive" size="sm" disabled>
        <hlm-spinner class="mr-2" />
        Deleting
      </button>
    </div>
  `,
})
export class SpinnerExampleButton {}
