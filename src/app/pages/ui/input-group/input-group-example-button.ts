import { Component, computed, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck, lucideCopy, lucideInfo, lucideStar } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { HlmPopoverImports } from '@spartan-ng/helm/popover';

@Component({
  selector: 'app-input-group-example-button',
  standalone: true,
  imports: [HlmInputGroupImports, HlmIcon, HlmPopoverImports, NgIcon],
  providers: [provideIcons({ lucideCheck, lucideCopy, lucideInfo, lucideStar })],
  host: {
    class: 'grid w-full max-w-sm gap-6',
  },
  template: `
    <div hlmInputGroup>
      <input hlmInputGroupInput placeholder="https://github.com/spartan-ng/spartan" readOnly />
      <div hlmInputGroupAddon align="inline-end">
        <button
          hlmInputGroupButton
          aria-label="Copy"
          title="Copy"
          size="icon-xs"
          (click)="_copy('https://github.com/spartan-ng/spartan')"
        >
          <ng-icon hlm [name]="_isCopied() ? 'lucideCheck' : 'lucideCopy'" />
        </button>
      </div>
    </div>

    <div hlmInputGroup class="[--radius:9999px]">
      <div hlmInputGroupAddon>
        <button
          hlmInputGroupButton
          variant="secondary"
          size="icon-xs"
          hlmPopoverTrigger
          [hlmPopoverTriggerFor]="brnPopover"
        >
          <ng-icon hlm name="lucideInfo" />
        </button>
      </div>

      <div hlmInputGroupAddon class="text-muted-foreground pl-1.5 font-mono text-xs">https://</div>
      <input hlmInputGroupInput id="input-secure-19" />
      <div hlmInputGroupAddon align="inline-end">
        <button hlmInputGroupButton size="icon-xs" (click)="_toggleFavorite()">
          <ng-icon hlm name="lucideStar" [class]="_favoriteClass()" />
        </button>
      </div>
    </div>

    <div hlmInputGroup>
      <input hlmInputGroupInput placeholder="Type to search..." />
      <div hlmInputGroupAddon align="inline-end">
        <button
          hlmInputGroupButton
          variant="secondary"
          class="bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 border-none"
        >
          Search
        </button>
      </div>
    </div>

    <hlm-popover sideOffset="10" align="start" #brnPopover="brnPopover">
      <hlm-popover-content
        class="flex flex-col gap-1 rounded-xl text-sm"
        *hlmPopoverPortal="let ctx"
      >
        <p class="font-medium text-destructive">Connection not secure</p>
        <p class="text-muted-foreground">Sensitive info should not be entered on this site.</p>
      </hlm-popover-content>
    </hlm-popover>
  `,
})
export class InputGroupExampleButton {
  protected readonly _isCopied = signal(false);
  protected readonly _isFavorite = signal(false);
  protected readonly _favoriteClass = computed(() =>
    this._isFavorite() ? '[&>svg]:fill-yellow-400 [&>svg]:stroke-yellow-400' : '',
  );

  protected _copy(text: string) {
    void navigator.clipboard.writeText(text);
    this._isCopied.set(true);

    setTimeout(() => {
      this._isCopied.set(false);
    }, 3000);
  }

  protected _toggleFavorite(): void {
    this._isFavorite.update((f) => !f);
  }
}
