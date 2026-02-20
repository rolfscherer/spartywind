import { Component } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-card-example-size',
  standalone: true,
  imports: [HlmCardImports, HlmButtonImports],
  template: `
    <div hlmCard size="sm" class="mx-auto w-full max-w-sm">
      <div hlmCardHeader>
        <h3 hlmCardTitle>Small Card</h3>
        <p hlmCardDescription>This card uses the small size variant.</p>
      </div>
      <div hlmCardContent>
        <p>
          The card component supports a size prop that can be set to "sm" for a more compact
          appearance.
        </p>
      </div>
      <div hlmCardFooter>
        <button hlmBtn variant="outline" size="sm" class="w-full">Action</button>
      </div>
    </div>
  `,
})
export class CardExampleSize {}
