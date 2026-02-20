import { Component } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-button-example-variants',
  standalone: true,
  imports: [HlmButtonImports],
  template: `
    <div class="flex flex-wrap gap-4">
      <button hlmBtn>Default</button>
      <button hlmBtn variant="secondary">Secondary</button>
      <button hlmBtn variant="destructive">Destructive</button>
      <button hlmBtn variant="outline">Outline</button>
      <button hlmBtn variant="ghost">Ghost</button>
      <button hlmBtn variant="link">Link</button>
    </div>
  `,
})
export class ButtonExampleVariants {}
