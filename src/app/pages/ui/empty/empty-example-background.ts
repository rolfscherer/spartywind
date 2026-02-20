import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBell, lucideRefreshCcw } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';

import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-empty-example-background',
  standalone: true,
  imports: [NgIcon, HlmIcon, HlmButton, HlmEmptyImports],
  providers: [provideIcons({ lucideBell, lucideRefreshCcw })],
  template: `
    <div
      hlmEmpty
      class="from-blue-50 to-background dark:from-blue-950/20 h-80 w-full bg-gradient-to-b from-0% to-100% rounded-xl border border-blue-100 dark:border-blue-900/50 shadow-sm"
    >
      <div hlmEmptyHeader>
        <div hlmEmptyMedia variant="icon" class="bg-blue-500 text-white p-3 rounded-xl shadow-lg">
          <ng-icon hlm name="lucideBell" size="xl" />
        </div>
        <div hlmEmptyTitle class="text-blue-900 dark:text-blue-100">No notifications</div>
        <div hlmEmptyDescription class="text-blue-700/70 dark:text-blue-300/70">
          You're all caught up. New notifications will appear here when they arrive.
        </div>
      </div>
      <div hlmEmptyContent>
        <button
          hlmBtn
          variant="outline"
          class="bg-white/50 backdrop-blur-sm border-blue-200 text-blue-700 hover:bg-blue-50 hover:text-blue-800"
        >
          <ng-icon hlm name="lucideRefreshCcw" class="mr-2" />
          Refresh Inbox
        </button>
      </div>
    </div>
  `,
})
export class EmptyExampleBackground {}
