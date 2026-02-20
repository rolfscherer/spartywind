import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowUp } from '@ng-icons/lucide';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmSpinner } from '@spartan-ng/helm/spinner';

@Component({
  selector: 'app-spinner-example-input-group',
  standalone: true,
  imports: [HlmSpinner, HlmInputGroupImports, NgIcon],
  providers: [provideIcons({ lucideArrowUp })],
  template: `
    <div class="flex w-full max-w-md flex-col gap-4">
      <div hlmInputGroup>
        <input hlmInputGroupInput placeholder="Send a message..." disabled />
        <div hlmInputGroupAddon align="inline-end">
          <hlm-spinner />
        </div>
      </div>
      <div hlmInputGroup>
        <textarea hlmInputGroupTextarea placeholder="Send a message..." disabled></textarea>
        <div hlmInputGroupAddon align="block-end">
          <hlm-spinner class="mr-2" />
          Validating...
          <button class="ml-auto" hlmInputGroupButton variant="default">
            <ng-icon name="lucideArrowUp" />
            <span class="sr-only">Send</span>
          </button>
        </div>
      </div>
    </div>
  `,
})
export class SpinnerExampleInputGroup {}
