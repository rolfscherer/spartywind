import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmKbdImports } from '@spartan-ng/helm/kbd';

@Component({
  selector: 'app-kbd-example-button',
  imports: [HlmKbdImports, HlmButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-wrap items-center justify-center gap-6">
      <button hlmBtn variant="outline" size="sm" class="pr-2 border-blue-200 dark:border-blue-900">
        Search Records
        <kbd hlmKbd class="ml-2 font-mono text-[10px] bg-blue-50 dark:bg-blue-950 border-blue-200"
          >⌘K</kbd
        >
      </button>

      <button
        hlmBtn
        variant="outline"
        size="sm"
        class="pr-2 border-green-200 dark:border-green-900"
      >
        Accept Changes
        <kbd
          hlmKbd
          class="ml-2 font-mono text-[10px] bg-green-50 dark:bg-green-950 border-green-200"
          >↵</kbd
        >
      </button>

      <button
        hlmBtn
        variant="outline"
        size="sm"
        class="pr-2 border-destructive/20 dark:border-destructive/40"
      >
        Cancel Action
        <kbd
          hlmKbd
          class="ml-2 font-mono text-[10px] bg-destructive/5 dark:bg-destructive/10 border-destructive/20"
          >Esc</kbd
        >
      </button>
    </div>
  `,
})
export class KbdExampleButton {}
