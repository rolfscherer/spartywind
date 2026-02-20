import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';

@Component({
  selector: 'app-combobox-example-multiple',
  standalone: true,
  imports: [HlmComboboxImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col space-y-4">
      <hlm-combobox-multiple class="w-[350px]" [(value)]="selectedFrameworks">
        <hlm-combobox-chips>
          <ng-template hlmComboboxValues let-values>
            @for (value of values; track value) {
              <hlm-combobox-chip [value]="value">{{ value }}</hlm-combobox-chip>
            }
          </ng-template>
          <input hlmComboboxChipInput placeholder="Select frameworks..." />
        </hlm-combobox-chips>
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
      </hlm-combobox-multiple>

      <p class="text-sm text-muted-foreground">
        Selected:
        <span class="font-mono font-bold text-foreground">
          {{ selectedFrameworks().length ? selectedFrameworks().join(', ') : 'none' }}
        </span>
      </p>
    </div>
  `,
})
export class ComboboxExampleMultiple {
  public frameworks = [
    { label: 'AnalogJs', value: 'analogjs' },
    { label: 'Angular', value: 'angular' },
    { label: 'Vue', value: 'vue' },
    { label: 'Nuxt', value: 'nuxt' },
    { label: 'React', value: 'react' },
    { label: 'NextJs', value: 'nextjs' },
  ];

  public selectedFrameworks = signal<string[]>(['Angular', 'React']);
}
