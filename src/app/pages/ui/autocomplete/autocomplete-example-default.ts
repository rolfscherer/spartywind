import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { HlmAutocompleteImports } from '@spartan-ng/helm/autocomplete';

interface SpartanComponent {
  id: string;
  value: string;
}

@Component({
  selector: 'app-autocomplete-example-default',
  standalone: true,
  imports: [HlmAutocompleteImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-autocomplete [(search)]="search" class="w-full max-w-[300px]">
      <hlm-autocomplete-input placeholder="Search components..." />
      <hlm-autocomplete-content *hlmAutocompletePortal>
        <hlm-autocomplete-empty>No components found.</hlm-autocomplete-empty>
        <div hlmAutocompleteList>
          @for (component of filteredOptions(); track component.id) {
            <hlm-autocomplete-item [value]="component.value">
              {{ component.value }}
            </hlm-autocomplete-item>
          }
        </div>
      </hlm-autocomplete-content>
    </hlm-autocomplete>
  `,
})
export class AutocompleteExampleDefault {
  private readonly _components: SpartanComponent[] = [
    { id: 'accordion', value: 'Accordion' },
    { id: 'alert', value: 'Alert' },
    { id: 'alert-dialog', value: 'Alert Dialog' },
    { id: 'aspect-ratio', value: 'Aspect Ratio' },
    { id: 'autocomplete', value: 'Autocomplete' },
    { id: 'avatar', value: 'Avatar' },
    { id: 'badge', value: 'Badge' },
    { id: 'button', value: 'Button' },
    { id: 'checkbox', value: 'Checkbox' },
    { id: 'collapsible', value: 'Collapsible' },
    { id: 'combobox', value: 'Combobox' },
    { id: 'command', value: 'Command' },
    { id: 'context-menu', value: 'Context Menu' },
    { id: 'data-table', value: 'Data Table' },
  ];

  public readonly search = signal('');

  public readonly filteredOptions = computed(() =>
    this._components.filter((component) =>
      component.value.toLowerCase().includes(this.search().toLowerCase()),
    ),
  );
}
