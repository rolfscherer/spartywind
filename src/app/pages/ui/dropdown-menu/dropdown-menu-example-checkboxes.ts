import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';

@Component({
  selector: 'app-dropdown-menu-example-checkboxes',
  standalone: true,
  imports: [HlmDropdownMenuImports, HlmButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button hlmBtn variant="outline" [hlmDropdownMenuTrigger]="menu">Open Checkboxes</button>

    <ng-template #menu>
      <hlm-dropdown-menu class="w-56">
        <hlm-dropdown-menu-group>
          <hlm-dropdown-menu-label>Appearance Settings</hlm-dropdown-menu-label>

          <hlm-dropdown-menu-separator />

          <button
            hlmDropdownMenuCheckbox
            [checked]="statusBar()"
            (triggered)="statusBar.set(!statusBar())"
          >
            <hlm-dropdown-menu-checkbox-indicator />
            <span>Status Bar</span>
          </button>

          <button
            hlmDropdownMenuCheckbox
            disabled
            [checked]="activityBar()"
            (triggered)="activityBar.set(!activityBar())"
          >
            <hlm-dropdown-menu-checkbox-indicator />
            <span>Activity Bar</span>
          </button>

          <button hlmDropdownMenuCheckbox [checked]="panel()" (triggered)="panel.set(!panel())">
            <hlm-dropdown-menu-checkbox-indicator />
            <span>Panel</span>
          </button>
        </hlm-dropdown-menu-group>

        <hlm-dropdown-menu-separator />

        <hlm-dropdown-menu-group>
          <hlm-dropdown-menu-label>Developer Tools</hlm-dropdown-menu-label>
          <button hlmDropdownMenuCheckbox [checked]="gitHub()" (triggered)="gitHub.set(!gitHub())">
            <hlm-dropdown-menu-checkbox-indicator />
            <span class="text-blue-600 dark:text-blue-400">GitHub Integration</span>
          </button>
          <button
            hlmDropdownMenuCheckbox
            [checked]="debugMode()"
            (triggered)="debugMode.set(!debugMode())"
          >
            <hlm-dropdown-menu-checkbox-indicator />
            <span class="text-orange-600 dark:text-orange-400 font-medium">Debug Mode</span>
          </button>
        </hlm-dropdown-menu-group>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class DropdownMenuExampleCheckboxes {
  public readonly statusBar = signal(true);
  public readonly activityBar = signal(false);
  public readonly panel = signal(true);
  public readonly gitHub = signal(true);
  public readonly debugMode = signal(false);
}
