import { Component } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-button-example-default',
  standalone: true,
  imports: [HlmButtonImports],
  template: ` <button hlmBtn>Button</button> `,
})
export class ButtonExampleDefault {}
