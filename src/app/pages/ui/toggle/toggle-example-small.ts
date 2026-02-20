import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideItalic } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmToggle } from '@spartan-ng/helm/toggle';

@Component({
  selector: 'app-toggle-example-small',
  standalone: true,
  imports: [HlmToggle, HlmIcon, NgIcon],
  providers: [provideIcons({ lucideItalic })],
  template: `
    <button hlmToggle size="sm" aria-label="Toggle italic">
      <ng-icon hlm size="sm" name="lucideItalic" />
    </button>
  `,
})
export class ToggleExampleSmall {}
