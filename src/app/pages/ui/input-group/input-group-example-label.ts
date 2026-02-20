import { Component } from '@angular/core';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmLabel } from '@spartan-ng/helm/label';

@Component({
  selector: 'app-input-group-example-label',
  standalone: true,
  imports: [HlmInputGroupImports, HlmLabel],
  host: {
    class: 'grid w-full max-w-sm gap-6',
  },
  template: `
    <div hlmInputGroup class="border-indigo-200 focus-within:border-indigo-500">
      <input hlmInputGroupInput id="username-input" placeholder="Enter username" />
      <div hlmInputGroupAddon>
        <label hlmLabel for="username-input" class="text-indigo-700 dark:text-indigo-300 font-bold"
          >@</label
        >
      </div>
    </div>

    <div hlmInputGroup class="border-green-200 focus-within:border-green-500">
      <input hlmInputGroupInput id="amount-input" placeholder="0.00" type="number" />
      <div hlmInputGroupAddon align="inline-end">
        <label hlmLabel for="amount-input" class="text-green-700 dark:text-green-300 font-medium"
          >EUR</label
        >
      </div>
    </div>
  `,
})
export class InputGroupExampleLabel {}
