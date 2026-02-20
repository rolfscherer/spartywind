import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus, lucideArrowUp } from '@ng-icons/lucide';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmSeparator } from '@spartan-ng/helm/separator';
import { HlmIcon } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-input-group-example-textarea',
  standalone: true,
  imports: [HlmInputGroupImports, NgIcon, HlmSeparator, HlmIcon],
  providers: [provideIcons({ lucidePlus, lucideArrowUp })],
  template: `
    <div class="w-full max-w-sm">
      <div
        hlmInputGroup
        class="bg-muted/30 border-blue-200 dark:border-blue-900 focus-within:border-blue-500 transition-colors"
      >
        <textarea
          hlmInputGroupTextarea
          placeholder="Ask anything or search..."
          class="min-h-[100px] resize-none bg-transparent"
        ></textarea>

        <div hlmInputGroupAddon align="block-end" class="bg-background/50 backdrop-blur-sm p-2">
          <button
            hlmInputGroupButton
            variant="outline"
            class="rounded-lg border-blue-200 text-blue-600 hover:bg-blue-50"
            size="icon-sm"
          >
            <ng-icon hlm name="lucidePlus" />
          </button>

          <span
            hlmInputGroupText
            class="ml-auto text-[10px] uppercase tracking-wider font-bold text-muted-foreground/60"
          >
            52% tokens used
          </span>

          <hlm-separator orientation="vertical" class="!h-4 mx-2" />

          <button
            hlmInputGroupButton
            variant="default"
            class="rounded-lg bg-blue-600 hover:bg-blue-700 shadow-md"
            size="icon-sm"
          >
            <ng-icon hlm name="lucideArrowUp" />
            <span class="sr-only">Send</span>
          </button>
        </div>
      </div>
      <p class="mt-2 text-center text-[10px] text-muted-foreground">
        AI may generate inaccurate info. Check important facts.
      </p>
    </div>
  `,
})
export class InputGroupExampleTextarea {}
