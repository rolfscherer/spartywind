import { Component, signal } from '@angular/core';
import { HlmSlider } from '@spartan-ng/helm/slider';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-slider-example-min-max',
  standalone: true,
  imports: [HlmSlider, HlmLabel],
  template: `
    <div class="w-72 space-y-8">
      <div class="space-y-4">
        <label hlmLabel for="custom-range-slider" class="text-sm font-medium"
          >Custom Range (10 - 50)</label
        >
        <hlm-slider id="custom-range-slider" [(value)]="value1" [min]="10" [max]="50" />
        <p class="text-xs text-muted-foreground text-center">Value: {{ value1() }}</p>
      </div>

      <div class="space-y-4">
        <label hlmLabel for="negative-range-slider" class="text-sm font-medium"
          >Negative Range (-100 to 100)</label
        >
        <hlm-slider id="negative-range-slider" [(value)]="value2" [min]="-100" [max]="100" />
        <p class="text-xs text-muted-foreground text-center">Value: {{ value2() }}</p>
      </div>
    </div>
  `,
})
export class SliderExampleMinMax {
  public readonly value1 = signal(25);
  public readonly value2 = signal(0);
}
