import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';

@Component({
  selector: 'app-combobox-example-default',
  standalone: true,
  imports: [FormsModule, HlmComboboxImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col space-y-4">
      <hlm-combobox class="w-[200px]" [(ngModel)]="selectedFramework">
        <hlm-combobox-input placeholder="Select a framework..." />
        <hlm-combobox-content *hlmComboboxPortal>
          <hlm-combobox-empty>No framework found.</hlm-combobox-empty>
          <div hlmComboboxList>
            @for (framework of frameworks; track framework.value) {
              <hlm-combobox-item [value]="framework.label">
                {{ framework.label }}
              </hlm-combobox-item>
            }
          </div>
        </hlm-combobox-content>
      </hlm-combobox>

      <p class="text-sm text-muted-foreground">
        Selected:
        <span class="font-mono font-bold text-foreground">{{ selectedFramework || 'none' }}</span>
      </p>
    </div>
  `,
})
export class ComboboxExampleDefault {
  public frameworks = [
    { label: 'AnalogJs', value: 'analogjs' },
    { label: 'Angular', value: 'angular' },
    { label: 'Vue', value: 'vue' },
    { label: 'Nuxt', value: 'nuxt' },
    { label: 'React', value: 'react' },
    { label: 'NextJs', value: 'nextjs' },
  ];

  public selectedFramework = '';
}
