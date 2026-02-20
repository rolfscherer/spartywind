import { Component, signal } from '@angular/core';
import { HlmSlider } from '@spartan-ng/helm/slider';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-slider-example-disabled',
  standalone: true,
  imports: [HlmSlider, HlmLabel],
  template: `
    <div class="w-72 space-y-4">
      <label hlmLabel for="disabled-slider" class="sr-only">Disabled Slider</label>
      <hlm-slider id="disabled-slider" [disabled]="true" [value]="value()" />
      <p class="text-sm text-muted-foreground text-center">
        Disabled Slider (Value: {{ value() }})
      </p>
    </div>
  `,
})
export class SliderExampleDisabled {
  public readonly value = signal(50);
}
