import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideItalic } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmToggle } from '@spartan-ng/helm/toggle';

@Component({
  selector: 'app-toggle-example-large',
  standalone: true,
  imports: [HlmToggle, HlmIcon, NgIcon],
  providers: [provideIcons({ lucideItalic })],
  template: `
    <button hlmToggle size="lg" aria-label="Toggle italic">
      <ng-icon hlm size="lg" name="lucideItalic" />
    </button>
  `,
})
export class ToggleExampleLarge {}
