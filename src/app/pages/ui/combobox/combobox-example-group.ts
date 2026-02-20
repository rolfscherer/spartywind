import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCode, lucideSettings, lucideUser, lucideGlobe } from '@ng-icons/lucide';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { HlmInputGroupAddon } from '@spartan-ng/helm/input-group';
import { HlmIconImports } from '@spartan-ng/helm/icon';

interface GroupedItem {
  label: string;
  value: string;
  group: 'UI' | 'API';
  icon: string;
}

@Component({
  selector: 'app-combobox-example-group',
  standalone: true,
  imports: [HlmComboboxImports, HlmIconImports, NgIcon, HlmInputGroupAddon],
  providers: [provideIcons({ lucideCode, lucideSettings, lucideUser, lucideGlobe })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-combobox class="w-[200px]">
      <hlm-combobox-input placeholder="Select an item...">
        <hlm-input-group-addon>
          <ng-icon name="lucideGlobe" />
        </hlm-input-group-addon>
      </hlm-combobox-input>
      <hlm-combobox-content *hlmComboboxPortal>
        <hlm-combobox-empty>No item found.</hlm-combobox-empty>
        <div hlmComboboxList>
          <div hlmComboboxGroup>
            <div hlmComboboxLabel>UI Components</div>
            @for (item of uiItems(); track item.value) {
              <hlm-combobox-item [value]="item.label">
                <ng-icon [name]="item.icon" hlm size="sm" class="mr-2" />
                {{ item.label }}
              </hlm-combobox-item>
            }
          </div>
          <div hlmComboboxSeparator></div>
          <div hlmComboboxGroup>
            <div hlmComboboxLabel>API Endpoints</div>
            @for (item of apiItems(); track item.value) {
              <hlm-combobox-item [value]="item.label">
                <ng-icon [name]="item.icon" hlm size="sm" class="mr-2" />
                {{ item.label }}
              </hlm-combobox-item>
            }
          </div>
        </div>
      </hlm-combobox-content>
    </hlm-combobox>
  `,
})
export class ComboboxExampleGroup {
  public groupedItems = signal<GroupedItem[]>([
    { label: 'Profile', value: 'user', group: 'UI', icon: 'lucideUser' },
    { label: 'Settings', value: 'settings', group: 'UI', icon: 'lucideSettings' },
    { label: 'Endpoints', value: 'endpoints', group: 'API', icon: 'lucideCode' },
    { label: 'Webhooks', value: 'webhooks', group: 'API', icon: 'lucideCode' },
  ]);

  public uiItems = computed(() => this.groupedItems().filter((item) => item.group === 'UI'));
  public apiItems = computed(() => this.groupedItems().filter((item) => item.group === 'API'));
}
