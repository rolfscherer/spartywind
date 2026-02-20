import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmSpinner } from '@spartan-ng/helm/spinner';

@Component({
  selector: 'app-spinner-example-empty',
  standalone: true,
  imports: [HlmSpinner, HlmEmptyImports, HlmButton],
  template: `
    <div hlmEmpty>
      <div hlmEmptyHeader>
        <div hlmEmptyMedia variant="icon">
          <hlm-spinner />
        </div>
        <div hlmEmptyTitle>Processing your request</div>
        <div hlmEmptyDescription>
          Please wait while we process your request. Do not refresh the page.
        </div>
      </div>
      <div hlmEmptyContent>
        <button hlmBtn variant="outline" size="sm">Cancel</button>
      </div>
    </div>
  `,
})
export class SpinnerExampleEmpty {}
