import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmSlider } from '@spartan-ng/helm/slider';

import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-slider-example-template-form',
  standalone: true,
  imports: [HlmSlider, FormsModule, HlmLabel],
  template: `
    <div class="w-72 space-y-4">
      <div class="flex justify-between items-center">
        <label hlmLabel for="temp-slider" class="text-sm font-medium">Temperature</label>
        <span class="text-sm font-mono bg-muted px-2 py-1 rounded">{{ temperature() }}°C</span>
      </div>
      <hlm-slider
        id="temp-slider"
        [(ngModel)]="temperature"
        name="temperature"
        [min]="0"
        [max]="40"
      />
      <button class="text-xs text-primary underline" (click)="temperature.set(22)">
        Reset to 22°C
      </button>
    </div>
  `,
})
export class SliderExampleTemplateForm {
  public readonly temperature = signal(20);
}
