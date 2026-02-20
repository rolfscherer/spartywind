import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmMenubarImports } from '@spartan-ng/helm/menubar';

@Component({
  selector: 'app-menubar-example-colors',
  imports: [HlmMenubarImports, HlmDropdownMenuImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-8">
      <!-- Blue Theme -->
      <div>
        <h4 class="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">Blue Professional</h4>
        <hlm-menubar
          class="border-blue-200 bg-blue-50/30 dark:border-blue-900/50 dark:bg-blue-950/20"
        >
          <button
            [hlmMenubarTrigger]="blueFile"
            class="hover:bg-blue-100 dark:hover:bg-blue-900/50"
          >
            File
          </button>
          <button
            [hlmMenubarTrigger]="blueEdit"
            class="hover:bg-blue-100 dark:hover:bg-blue-900/50"
          >
            Edit
          </button>
        </hlm-menubar>
      </div>

      <!-- Green Theme -->
      <div>
        <h4 class="mb-2 text-sm font-medium text-green-600 dark:text-green-400">Success / Green</h4>
        <hlm-menubar
          class="border-green-200 bg-green-50/30 dark:border-green-900/50 dark:bg-green-950/20"
        >
          <button
            [hlmMenubarTrigger]="greenView"
            class="hover:bg-green-100 dark:hover:bg-green-900/50"
          >
            Project
          </button>
          <button
            [hlmMenubarTrigger]="greenView"
            class="hover:bg-green-100 dark:hover:bg-green-900/50"
          >
            Build
          </button>
        </hlm-menubar>
      </div>

      <!-- Destructive -->
      <div>
        <h4 class="mb-2 text-sm font-medium text-destructive">Critical Actions</h4>
        <hlm-menubar class="border-destructive/20 bg-destructive/5">
          <button [hlmMenubarTrigger]="destMenu" class="text-destructive hover:bg-destructive/10">
            Admin Panel
          </button>
          <button [hlmMenubarTrigger]="destMenu" class="hover:bg-destructive/10">Security</button>
        </hlm-menubar>
      </div>
    </div>

    <!-- Blue Templates -->
    <ng-template #blueFile>
      <hlm-dropdown-menu class="border-blue-200 dark:border-blue-800">
        <button hlmDropdownMenuItem>New Analysis</button>
        <button hlmDropdownMenuItem>Open Report</button>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem class="text-blue-600">Export PDF</button>
      </hlm-dropdown-menu>
    </ng-template>

    <ng-template #blueEdit>
      <hlm-dropdown-menu>
        <button hlmDropdownMenuItem>Undo Action</button>
        <button hlmDropdownMenuItem>Clear Data</button>
      </hlm-dropdown-menu>
    </ng-template>

    <!-- Green Templates -->
    <ng-template #greenView>
      <hlm-dropdown-menu class="border-green-200 dark:border-green-800">
        <button hlmDropdownMenuItem>Run Pipeline</button>
        <button hlmDropdownMenuItem>Test Suite</button>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem checked>
          <hlm-dropdown-menu-checkbox-indicator class="text-green-600" />
          Auto-Deploy
        </button>
      </hlm-dropdown-menu>
    </ng-template>

    <!-- Destructive Templates -->
    <ng-template #destMenu>
      <hlm-dropdown-menu class="border-destructive/20">
        <button hlmDropdownMenuItem>System Logs</button>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem class="text-destructive font-bold">Factory Reset</button>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class MenubarExampleColors {}
