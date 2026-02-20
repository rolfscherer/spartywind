import { Component } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-button-example-sizes',
  standalone: true,
  imports: [HlmButtonImports],
  template: `
    <div class="flex flex-wrap items-center gap-4">
      <button hlmBtn size="xs">Extra Small</button>
      <button hlmBtn size="sm">Small</button>
      <button hlmBtn size="default">Default</button>
      <button hlmBtn size="lg">Large</button>
    </div>
  `,
})
export class ButtonExampleSizes {}
