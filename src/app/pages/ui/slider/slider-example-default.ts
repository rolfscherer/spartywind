import { Component, signal } from '@angular/core';
import { HlmSlider } from '@spartan-ng/helm/slider';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-slider-example-default',
  standalone: true,
  imports: [HlmSlider, HlmLabel],
  template: `
    <div class="w-72">
      <label hlmLabel for="default-slider" class="sr-only">Default Slider</label>
      <hlm-slider id="default-slider" [(value)]="value" />
      <p class="text-sm text-muted-foreground mt-2 text-center">Value: {{ value() }}</p>
    </div>
  `,
})
export class SliderExampleDefault {
  public readonly value = signal(50);
}
