import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmKbdImports } from '@spartan-ng/helm/kbd';

@Component({
  selector: 'app-kbd-example-group',
  imports: [HlmKbdImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col items-center gap-8">
      <div class="flex flex-col items-center gap-2">
        <span class="text-sm font-medium text-muted-foreground">Standard Group</span>
        <kbd hlmKbdGroup>
          <kbd hlmKbd>⌘</kbd>
          <kbd hlmKbd>K</kbd>
        </kbd>
      </div>

      <div class="flex flex-col items-center gap-2">
        <span class="text-sm font-medium text-muted-foreground">Complex Shortcut</span>
        <kbd hlmKbdGroup>
          <kbd hlmKbd>Ctrl</kbd>
          <kbd hlmKbd>Shift</kbd>
          <kbd hlmKbd>P</kbd>
        </kbd>
      </div>

      <div class="flex flex-col items-center gap-2">
        <span class="text-sm font-medium text-muted-foreground italic"
          >With helper text in a paragraph</span
        >
        <p class="text-muted-foreground text-sm">
          Press
          <kbd hlmKbdGroup>
            <kbd hlmKbd>Ctrl</kbd>
            <kbd hlmKbd>S</kbd>
          </kbd>
          to save your progress instantly.
        </p>
      </div>
    </div>
  `,
})
export class KbdExampleGroup {}
