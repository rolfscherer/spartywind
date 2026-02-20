import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-icon-example-default',
  standalone: true,
  imports: [NgIcon, HlmIcon],
  providers: [
    provideIcons({
      lucideChevronRight:
        '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>',
    }),
  ],
  template: `
    <div class="flex items-center justify-center p-4">
      <ng-icon hlm size="xl" name="lucideChevronRight" class="text-blue-600 dark:text-blue-400" />
    </div>
  `,
})
export class IconExampleDefault {}
