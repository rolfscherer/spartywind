import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLink2, lucideSearch } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';

@Component({
  selector: 'app-input-group-example-icon',
  standalone: true,
  imports: [HlmInputGroupImports, HlmIcon, NgIcon],
  providers: [
    provideIcons({
      lucideLink2,
      lucideSearch,
    }),
  ],
  host: {
    class: 'grid w-full max-w-sm gap-6',
  },
  template: `
    <div hlmInputGroup class="border-blue-200 focus-within:border-blue-500">
      <input hlmInputGroupInput placeholder="Search records..." />
      <div hlmInputGroupAddon>
        <ng-icon hlm name="lucideSearch" class="text-blue-500" />
      </div>
    </div>

    <div hlmInputGroup class="border-purple-200 focus-within:border-purple-500">
      <input hlmInputGroupInput placeholder="Attach documentation link" />
      <div hlmInputGroupAddon align="inline-end">
        <ng-icon hlm name="lucideLink2" class="text-purple-500" />
      </div>
    </div>
  `,
})
export class InputGroupExampleIcon {}
