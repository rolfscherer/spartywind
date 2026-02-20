import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLayout, lucideColumns, lucideGrid, lucideList } from '@ng-icons/lucide';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { HlmSelectImports } from '@spartan-ng/helm/select';

@Component({
  selector: 'app-select-example-value-template',
  imports: [BrnSelectImports, HlmSelectImports, NgIcon],
  providers: [
    provideIcons({
      lucideLayout,
      lucideColumns,
      lucideGrid,
      lucideList,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-4">
      <h4 class="text-sm font-semibold text-muted-foreground">Custom View Template</h4>
      <brn-select class="inline-block" placeholder="Choose a layout">
        <hlm-select-trigger class="w-64">
          <hlm-select-value>
            <div class="flex items-center gap-x-2" *brnSelectValue="let value">
              <ng-icon [name]="value.icon" class="text-blue-600 dark:text-blue-400" />
              <span class="font-medium">{{ value.label }}</span>
            </div>
          </hlm-select-value>
        </hlm-select-trigger>
        <hlm-select-content>
          @for (option of options; track option.label) {
            <hlm-option [value]="option">
              <ng-icon [name]="option.icon" class="mr-2 text-muted-foreground" />
              {{ option.label }}
            </hlm-option>
          }
        </hlm-select-content>
      </brn-select>
    </div>
  `,
})
export class SelectExampleValueTemplate {
  public readonly options = [
    { label: 'Single Column', icon: 'lucideLayout' },
    { label: 'Split View', icon: 'lucideColumns' },
    { label: 'Grid Dashboard', icon: 'lucideGrid' },
    { label: 'Compact List', icon: 'lucideList' },
  ];
}
