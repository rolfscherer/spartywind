import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmKbdImports } from '@spartan-ng/helm/kbd';

@Component({
  selector: 'app-kbd-example-default',
  imports: [HlmKbdImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col items-center gap-6">
      <div class="flex flex-col items-center gap-2">
        <span class="text-sm font-medium text-muted-foreground italic">Basic usage</span>
        <kbd hlmKbd>⌘</kbd>
      </div>

      <div class="flex flex-col items-center gap-2">
        <span class="text-sm font-medium text-muted-foreground italic">Symbols</span>
        <div class="flex gap-2">
          <kbd hlmKbd>⌘</kbd>
          <kbd hlmKbd>⇧</kbd>
          <kbd hlmKbd>⌥</kbd>
          <kbd hlmKbd>⌃</kbd>
        </div>
      </div>

      <div class="flex flex-col items-center gap-2">
        <span class="text-sm font-medium text-muted-foreground italic">Text Labels</span>
        <div class="flex gap-2">
          <kbd hlmKbd>Ctrl</kbd>
          <kbd hlmKbd>Alt</kbd>
          <kbd hlmKbd>Shift</kbd>
          <kbd hlmKbd>Enter</kbd>
        </div>
      </div>
    </div>
  `,
})
export class KbdExampleDefault {}
