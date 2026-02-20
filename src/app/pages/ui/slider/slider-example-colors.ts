import { Component, signal } from '@angular/core';
import { HlmSlider } from '@spartan-ng/helm/slider';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-slider-example-colors',
  standalone: true,
  imports: [HlmSlider, HlmLabel],
  template: `
    <div class="w-72 space-y-8">
      <div class="space-y-2">
        <label hlmLabel for="blue-slider" class="text-sm font-medium">Blue Slider</label>
        <hlm-slider
          id="blue-slider"
          class="[&_[brnSliderRange]]:bg-blue-500 [&_[brnSliderThumb]]:border-blue-500"
          [(value)]="value1"
        />
      </div>

      <div class="space-y-2">
        <label hlmLabel for="green-slider" class="text-sm font-medium">Green Slider</label>
        <hlm-slider
          id="green-slider"
          class="[&_[brnSliderRange]]:bg-green-500 [&_[brnSliderThumb]]:border-green-500"
          [(value)]="value2"
        />
      </div>

      <div class="space-y-2">
        <label hlmLabel for="destructive-slider" class="text-sm font-medium"
          >Destructive (Red) Slider</label
        >
        <hlm-slider
          id="destructive-slider"
          class="[&_[brnSliderRange]]:bg-destructive [&_[brnSliderThumb]]:border-destructive"
          [(value)]="value3"
        />
      </div>
    </div>
  `,
})
export class SliderExampleColors {
  public readonly value1 = signal(33);
  public readonly value2 = signal(66);
  public readonly value3 = signal(90);
}
