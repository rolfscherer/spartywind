import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBookmark } from '@ng-icons/lucide';
import { HlmToggle } from '@spartan-ng/helm/toggle';

@Component({
  selector: 'app-toggle-example-default',
  standalone: true,
  imports: [HlmToggle, NgIcon],
  providers: [provideIcons({ lucideBookmark })],
  template: `
    <button
      hlmToggle
      size="sm"
      variant="outline"
      aria-label="Toggle bookmark"
      class="data-[state=on]:bg-transparent data-[state=on]:*:[ng-icon]:*:[svg]:fill-red-500 data-[state=on]:*:[ng-icon]:*:[svg]:stroke-red-500"
    >
      <ng-icon name="lucideBookmark" />
      Bookmark
    </button>
  `,
})
export class ToggleExampleDefault {}
