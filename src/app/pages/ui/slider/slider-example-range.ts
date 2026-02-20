import { Component, signal } from '@angular/core';
import { HlmSlider } from '@spartan-ng/helm/slider';

@Component({
  selector: 'app-slider-example-range',
  standalone: true,
  imports: [HlmSlider],
  template: `
    <div class="w-72">
      <hlm-slider [value]="value()" (valueChange)="value.set($event)" [min]="0" [max]="100" />
      <p class="text-sm text-muted-foreground mt-2 text-center">Value: {{ value() }}</p>
    </div>
  `,
})
export class SliderExampleRange {
  public readonly value = signal(50);
}
