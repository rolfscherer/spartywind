import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBold, lucideItalic, lucideUnderline } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmToggleGroupImports } from '@spartan-ng/helm/toggle-group';

@Component({
  selector: 'app-toggle-group-size',
  standalone: true,
  imports: [HlmToggleGroupImports, HlmIcon, NgIcon],
  providers: [provideIcons({ lucideBold, lucideItalic, lucideUnderline })],
  template: `
    <div class="flex flex-col gap-4">
      <div class="flex flex-col gap-2">
        <span class="text-sm font-medium">Small (size="sm")</span>
        <hlm-toggle-group type="multiple" size="sm">
          <button hlmToggleGroupItem value="bold" aria-label="Toggle bold">
            <ng-icon hlm size="sm" name="lucideBold" />
          </button>
          <button hlmToggleGroupItem value="italic" aria-label="Toggle italic">
            <ng-icon hlm size="sm" name="lucideItalic" />
          </button>
        </hlm-toggle-group>
      </div>

      <div class="flex flex-col gap-2">
        <span class="text-sm font-medium">Large (size="lg")</span>
        <hlm-toggle-group type="multiple" size="lg">
          <button hlmToggleGroupItem value="bold" aria-label="Toggle bold">
            <ng-icon hlm size="sm" name="lucideBold" />
          </button>
          <button hlmToggleGroupItem value="italic" aria-label="Toggle italic">
            <ng-icon hlm size="sm" name="lucideItalic" />
          </button>
        </hlm-toggle-group>
      </div>
    </div>
  `,
})
export class ToggleGroupSizeComponent {}
