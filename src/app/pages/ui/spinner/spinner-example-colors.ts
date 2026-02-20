import { Component } from '@angular/core';
import { HlmSpinner } from '@spartan-ng/helm/spinner';

@Component({
  selector: 'app-spinner-example-colors',
  standalone: true,
  imports: [HlmSpinner],
  template: `
    <div class="flex flex-col gap-6">
      <div class="flex items-center gap-6">
        <hlm-spinner class="text-2xl text-red-500" />
        <hlm-spinner class="text-2xl text-green-500" />
        <hlm-spinner class="text-2xl text-blue-500" />
        <hlm-spinner class="text-2xl text-yellow-500" />
        <hlm-spinner class="text-2xl text-purple-500" />
      </div>
      <div class="flex items-center gap-6">
        <hlm-spinner class="text-2xl text-orange-500" />
        <hlm-spinner class="text-2xl text-pink-500" />
        <hlm-spinner class="text-2xl text-cyan-500" />
        <hlm-spinner class="text-2xl text-teal-500" />
        <hlm-spinner class="text-2xl text-indigo-500" />
      </div>
      <div class="flex items-center gap-6">
        <hlm-spinner class="text-2xl text-primary" />
        <hlm-spinner class="text-2xl text-secondary" />
        <hlm-spinner class="text-2xl text-muted-foreground" />
        <hlm-spinner class="text-2xl text-destructive" />
      </div>
    </div>
  `,
})
export class SpinnerExampleColors {}
