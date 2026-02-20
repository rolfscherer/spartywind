import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideUnderline } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmToggle } from '@spartan-ng/helm/toggle';

@Component({
  selector: 'app-toggle-example-disabled',
  standalone: true,
  imports: [HlmToggle, HlmIcon, NgIcon],
  providers: [provideIcons({ lucideUnderline })],
  template: `
    <button hlmToggle aria-label="Toggle underline" disabled>
      <ng-icon hlm size="sm" name="lucideUnderline" />
    </button>
  `,
})
export class ToggleExampleDisabled {}
