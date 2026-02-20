import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-icon-example-size',
  standalone: true,
  imports: [NgIcon, HlmIcon],
  providers: [
    provideIcons({
      lucideChevronRight:
        '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>',
    }),
  ],
  template: `
    <div class="flex items-center gap-6 p-4">
      <ng-icon hlm size="sm" name="lucideChevronRight" class="text-slate-400" />
      <ng-icon hlm name="lucideChevronRight" class="text-slate-600 dark:text-slate-300" />
      <ng-icon hlm size="lg" name="lucideChevronRight" class="text-blue-500" />
      <ng-icon hlm size="xl" name="lucideChevronRight" class="text-purple-500" />
      <ng-icon hlm size="64px" name="lucideChevronRight" class="text-orange-500" />
    </div>
  `,
})
export class IconExampleSize {}
