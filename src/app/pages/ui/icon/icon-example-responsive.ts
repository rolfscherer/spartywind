import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-icon-example-responsive',
  standalone: true,
  imports: [NgIcon, HlmIcon],
  providers: [
    provideIcons({
      lucideChevronRight:
        '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>',
    }),
  ],
  template: `
    <div class="flex items-center justify-center p-8 bg-muted/20 rounded-lg">
      <ng-icon
        hlm
        class="text-blue-600 dark:text-blue-400 text-3xl sm:text-4xl md:text-6xl lg:text-8xl transition-all"
        name="lucideChevronRight"
      />
    </div>
  `,
})
export class IconExampleResponsive {}
