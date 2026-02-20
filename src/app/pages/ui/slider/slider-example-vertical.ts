import { Component, signal } from '@angular/core';
import { HlmSlider } from '@spartan-ng/helm/slider';

@Component({
  selector: 'app-slider-example-vertical',
  standalone: true,
  imports: [HlmSlider],
  template: `
    <div class="flex h-48 items-center space-x-12">
      <div class="flex flex-col items-center gap-4 h-full">
        <div class="h-32">
          <hlm-slider [(value)]="value1" orientation="vertical" />
        </div>
        <span class="text-sm font-medium">{{ value1() }}</span>
      </div>

      <div class="flex flex-col items-center gap-4 h-full">
        <div class="h-32">
          <hlm-slider [(value)]="value2" orientation="vertical" />
        </div>
        <span class="text-sm font-medium">{{ value2() }}</span>
      </div>

      <div class="flex flex-col items-center gap-4 h-full">
        <div class="h-32">
          <hlm-slider [(value)]="value3" orientation="vertical" />
        </div>
        <span class="text-sm font-medium">{{ value3() }}</span>
      </div>
    </div>
  `,
})
export class SliderExampleVertical {
  public readonly value1 = signal(20);
  public readonly value2 = signal(50);
  public readonly value3 = signal(80);
}
