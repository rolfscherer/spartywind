import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideItalic } from '@ng-icons/lucide';
import { HlmToggle } from '@spartan-ng/helm/toggle';

@Component({
  selector: 'app-toggle-example-with-text',
  standalone: true,
  imports: [HlmToggle, NgIcon],
  providers: [provideIcons({ lucideItalic })],
  template: `
    <button hlmToggle aria-label="Toggle italic">
      <ng-icon name="lucideItalic" class="mr-2 h-4 w-4" />
      Italic
    </button>
  `,
})
export class ToggleExampleWithText {}
