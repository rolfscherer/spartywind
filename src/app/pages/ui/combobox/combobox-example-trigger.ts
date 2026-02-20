import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronsUpDown, lucideCheck } from '@ng-icons/lucide';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmIconImports } from '@spartan-ng/helm/icon';

@Component({
  selector: 'app-combobox-example-trigger',
  standalone: true,
  imports: [HlmComboboxImports, HlmButtonImports, HlmIconImports, NgIcon],
  providers: [provideIcons({ lucideChevronsUpDown, lucideCheck })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-combobox [value]="selectedFramework()" (valueChange)="onValueChange($event)">
      <hlm-combobox-trigger hlmBtn variant="outline" class="w-[200px] justify-between">
        {{ selectedFramework() ? selectedFramework() : 'Select framework...' }}
        <ng-icon hlm name="lucideChevronsUpDown" class="ml-2 size-4 shrink-0 opacity-50" />
      </hlm-combobox-trigger>
      <hlm-combobox-content *hlmComboboxPortal class="w-[200px]">
        <hlm-combobox-input placeholder="Search framework..." />
        <hlm-combobox-empty>No framework found.</hlm-combobox-empty>
        <div hlmComboboxList>
          @for (framework of frameworks; track framework.value) {
            <hlm-combobox-item [value]="framework.label">
              <ng-icon
                hlm
                name="lucideCheck"
                [class.opacity-0]="selectedFramework() !== framework.label"
                class="mr-2 size-4"
              />
              {{ framework.label }}
            </hlm-combobox-item>
          }
        </div>
      </hlm-combobox-content>
    </hlm-combobox>
  `,
})
export class ComboboxExampleTrigger {
  public frameworks = [
    { label: 'AnalogJs', value: 'analogjs' },
    { label: 'Angular', value: 'angular' },
    { label: 'Vue', value: 'vue' },
    { label: 'Nuxt', value: 'nuxt' },
    { label: 'React', value: 'react' },
    { label: 'NextJs', value: 'nextjs' },
  ];

  public selectedFramework = signal('');

  onValueChange(value: string | null) {
    if (value !== null) {
      this.selectedFramework.set(value);
    }
  }
}
