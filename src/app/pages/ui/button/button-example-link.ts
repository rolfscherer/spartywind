import { Component } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-button-example-link',
  standalone: true,
  imports: [HlmButtonImports],
  template: `
    <div class="flex flex-wrap gap-4">
      <a hlmBtn variant="link" href="https://github.com/spartan-ng/spartan" target="_blank">
        GitHub Repository
      </a>
      <button hlmBtn variant="outline">Internal Link</button>
    </div>
  `,
})
export class ButtonExampleLink {}
