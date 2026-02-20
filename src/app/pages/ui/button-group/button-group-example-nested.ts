import { Component } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucideArrowLeft, lucideArrowRight } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmButtonGroupImports } from '@spartan-ng/helm/button-group';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { NgIcon } from '@ng-icons/core';

@Component({
  selector: 'app-button-group-example-nested',
  standalone: true,
  imports: [HlmIconImports, HlmButtonImports, HlmButtonGroupImports, NgIcon],
  providers: [provideIcons({ lucideArrowRight, lucideArrowLeft })],
  template: `
    <div hlmButtonGroup>
      <div hlmButtonGroup>
        <button hlmBtn variant="outline" size="sm">1</button>
        <button hlmBtn variant="outline" size="sm">2</button>
        <button hlmBtn variant="outline" size="sm">3</button>
        <button hlmBtn variant="outline" size="sm">4</button>
        <button hlmBtn variant="outline" size="sm">5</button>
      </div>
      <div hlmButtonGroup>
        <button hlmBtn variant="outline" size="icon-sm" aria-label="Previous">
          <ng-icon hlm name="lucideArrowLeft" size="sm" />
        </button>
        <button hlmBtn variant="outline" size="icon-sm" aria-label="Next">
          <ng-icon hlm name="lucideArrowRight" size="sm" />
        </button>
      </div>
    </div>
  `,
})
export class ButtonGroupExampleNested {}
