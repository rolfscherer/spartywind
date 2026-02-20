import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMail, lucideChevronRight, lucideLoader2 } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-button-example-icons',
  standalone: true,
  imports: [HlmButtonImports, NgIcon],
  providers: [provideIcons({ lucideMail, lucideChevronRight, lucideLoader2 })],
  template: `
    <div class="flex flex-wrap gap-4">
      <button hlmBtn>
        <ng-icon hlm name="lucideMail" class="mr-2" />
        Login with Email
      </button>

      <button hlmBtn variant="outline">
        Next
        <ng-icon hlm name="lucideChevronRight" class="ml-2" />
      </button>

      <button hlmBtn size="icon" variant="outline">
        <ng-icon hlm name="lucideChevronRight" />
      </button>

      <button hlmBtn disabled>
        <ng-icon hlm name="lucideLoader2" class="mr-2 animate-spin" />
        Please wait
      </button>
    </div>
  `,
})
export class ButtonExampleIcons {}
