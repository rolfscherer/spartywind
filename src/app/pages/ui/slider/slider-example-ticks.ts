import { Component, signal } from '@angular/core';
import { HlmSlider } from '@spartan-ng/helm/slider';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-slider-example-ticks',
  standalone: true,
  imports: [HlmSlider, HlmLabel],
  template: `
    <div class="w-72 space-y-8">
      <div class="space-y-4">
        <label hlmLabel for="steps-slider" class="text-sm font-medium">Steps (10)</label>
        <hlm-slider id="steps-slider" [(value)]="value1" [step]="10" />
        <p class="text-xs text-muted-foreground">Value: {{ value1() }}</p>
      </div>

      <div class="space-y-4">
        <label hlmLabel for="vertical-ticks-slider" class="text-sm font-medium"
          >Vertical with Ticks (Step 20)</label
        >
        <div class="h-48 flex justify-center">
          <hlm-slider
            id="vertical-ticks-slider"
            [(value)]="value3"
            [step]="20"
            [showTicks]="true"
            orientation="vertical"
          />
        </div>
        <p class="text-xs text-muted-foreground text-center">Value: {{ value3() }}</p>
      </div>
    </div>
  `,
})
export class SliderExampleTicks {
  public readonly value1 = signal(30);
  public readonly value2 = signal(40);
  public readonly value3 = signal(60);
}
