import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-default',
  imports: [HlmItemImports, HlmButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div hlmItem class="max-w-md">
      <div hlmItemContent>
        <div hlmItemTitle>Standard Account</div>
        <p hlmItemDescription>Access to basic features and community support.</p>
      </div>
      <div hlmItemActions>
        <button hlmBtn variant="outline" size="sm">Manage</button>
      </div>
    </div>
  `,
})
export class ItemExampleDefault {}
