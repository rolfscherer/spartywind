import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';

@Component({
  selector: 'app-dropdown-menu-example-radio-group',
  standalone: true,
  imports: [HlmDropdownMenuImports, HlmButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button hlmBtn variant="outline" [hlmDropdownMenuTrigger]="menu">Open Radio Group</button>

    <ng-template #menu>
      <hlm-dropdown-menu class="w-56">
        <hlm-dropdown-menu-group>
          <hlm-dropdown-menu-label>Display Density</hlm-dropdown-menu-label>
          <hlm-dropdown-menu-separator />
          @let d = density();
          <button
            hlmDropdownMenuRadio
            [checked]="d === 'default'"
            (triggered)="density.set('default')"
          >
            <hlm-dropdown-menu-radio-indicator />
            <span>Default</span>
          </button>
          <button
            hlmDropdownMenuRadio
            [checked]="d === 'comfortable'"
            (triggered)="density.set('comfortable')"
          >
            <hlm-dropdown-menu-radio-indicator />
            <span>Comfortable</span>
          </button>
          <button
            hlmDropdownMenuRadio
            [checked]="d === 'compact'"
            (triggered)="density.set('compact')"
          >
            <hlm-dropdown-menu-radio-indicator />
            <span>Compact</span>
          </button>
        </hlm-dropdown-menu-group>

        <hlm-dropdown-menu-separator />

        <hlm-dropdown-menu-group>
          <hlm-dropdown-menu-label>Theme Color</hlm-dropdown-menu-label>
          @let c = theme();
          <button hlmDropdownMenuRadio [checked]="c === 'blue'" (triggered)="theme.set('blue')">
            <hlm-dropdown-menu-radio-indicator />
            <span class="text-blue-600 dark:text-blue-400 font-medium">Ocean Blue</span>
          </button>
          <button hlmDropdownMenuRadio [checked]="c === 'green'" (triggered)="theme.set('green')">
            <hlm-dropdown-menu-radio-indicator />
            <span class="text-green-600 dark:text-green-400 font-medium">Forest Green</span>
          </button>
          <button hlmDropdownMenuRadio [checked]="c === 'purple'" (triggered)="theme.set('purple')">
            <hlm-dropdown-menu-radio-indicator />
            <span class="text-purple-600 dark:text-purple-400 font-medium">Royal Purple</span>
          </button>
        </hlm-dropdown-menu-group>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class DropdownMenuExampleRadioGroup {
  public readonly density = signal<'default' | 'comfortable' | 'compact'>('comfortable');
  public readonly theme = signal<'blue' | 'green' | 'purple'>('blue');
}
