import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HlmSlider } from '@spartan-ng/helm/slider';
import { JsonPipe, AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-slider-example-form',
  standalone: true,
  imports: [ReactiveFormsModule, HlmSlider, JsonPipe, AsyncPipe],
  template: `
    <div class="w-72 space-y-4">
      <div class="p-4 rounded-md bg-muted border border-border">
        <p class="text-xs font-mono">
          Form Value: {{ temperatureGroup.controls.temperature.valueChanges | async | json }}
        </p>
      </div>
      <form [formGroup]="temperatureGroup">
        <hlm-slider formControlName="temperature" />
      </form>
    </div>
  `,
})
export class SliderExampleForm {
  public readonly temperatureGroup = new FormGroup({
    temperature: new FormControl(26),
  });
}
