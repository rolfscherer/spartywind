import { Component, signal } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucideCheck, lucideChevronsUpDown, lucideSearch } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmCommandImports } from '@spartan-ng/helm/command';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { HlmPopoverImports } from '@spartan-ng/helm/popover';
import { NgIcon } from '@ng-icons/core';
import { BrnDialogState } from '@spartan-ng/brain/dialog';

interface Framework {
  label: string;
  value: string;
}

@Component({
  selector: 'app-command-example-combobox',
  standalone: true,
  imports: [HlmCommandImports, HlmIconImports, HlmButton, HlmPopoverImports, NgIcon],
  providers: [provideIcons({ lucideChevronsUpDown, lucideSearch, lucideCheck })],
  template: `
    <hlm-popover [state]="state()" (stateChanged)="stateChanged($event)" sideOffset="5">
      <button
        class="w-[200px] justify-between"
        id="framework-trigger"
        hlmPopoverTrigger
        (click)="state.set('open')"
        hlmBtn
        variant="outline"
      >
        {{ currentFramework() ? currentFramework()?.label : 'Select framework...' }}
        <ng-icon hlm size="sm" name="lucideChevronsUpDown" class="ml-2 opacity-50" />
      </button>
      <hlm-command
        *hlmPopoverPortal="let ctx"
        hlmPopoverContent
        class="w-[200px] p-0 shadow-md border rounded-md"
      >
        <hlm-command-input placeholder="Search framework..." />
        <div
          *hlmCommandEmptyState
          hlmCommandEmpty
          class="py-6 text-center text-sm text-muted-foreground"
        >
          No results found.
        </div>
        <hlm-command-list>
          <hlm-command-group>
            @for (framework of frameworks; track framework.value) {
              <button
                hlm-command-item
                [value]="framework.value"
                (selected)="commandSelected(framework)"
                class="flex items-center justify-between"
              >
                <span>{{ framework.label }}</span>
                <ng-icon
                  hlm
                  size="sm"
                  [class.opacity-0]="currentFramework()?.value !== framework.value"
                  name="lucideCheck"
                  class="text-primary"
                />
              </button>
            }
          </hlm-command-group>
        </hlm-command-list>
      </hlm-command>
    </hlm-popover>
  `,
})
export class CommandExampleCombobox {
  public frameworks = [
    { label: 'AnalogJs', value: 'analogjs' },
    { label: 'Angular', value: 'angular' },
    { label: 'Vue', value: 'vue' },
    { label: 'Nuxt', value: 'nuxt' },
    { label: 'React', value: 'react' },
    { label: 'NextJs', value: 'nextjs' },
  ];

  public readonly currentFramework = signal<Framework | undefined>(undefined);
  public readonly state = signal<BrnDialogState>('closed');

  stateChanged(state: BrnDialogState) {
    this.state.set(state);
  }

  commandSelected(framework: Framework) {
    this.state.set('closed');
    if (this.currentFramework()?.value === framework.value) {
      this.currentFramework.set(undefined);
    } else {
      this.currentFramework.set(framework);
    }
  }
}
