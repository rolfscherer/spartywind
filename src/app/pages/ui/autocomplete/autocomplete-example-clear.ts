import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { HlmAutocompleteImports } from '@spartan-ng/helm/autocomplete';

@Component({
  selector: 'app-autocomplete-example-clear',
  standalone: true,
  imports: [HlmAutocompleteImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-autocomplete [(search)]="search" class="w-full max-w-[300px]">
      <hlm-autocomplete-input placeholder="Search frameworks..." showClear />
      <hlm-autocomplete-content *hlmAutocompletePortal>
        <hlm-autocomplete-empty>No framework found.</hlm-autocomplete-empty>
        <div hlmAutocompleteList>
          @for (option of filteredOptions(); track option) {
            <hlm-autocomplete-item [value]="option">
              {{ option }}
            </hlm-autocomplete-item>
          }
        </div>
      </hlm-autocomplete-content>
    </hlm-autocomplete>
  `,
})
export class AutocompleteExampleClear {
  private readonly _options: string[] = [
    'Angular',
    'React',
    'Vue',
    'Svelte',
    'Solid',
    'Qwik',
    'Ember',
    'Preact',
    'Lit',
    'Alpine',
  ];

  public readonly search = signal('');

  public readonly filteredOptions = computed(() =>
    this._options.filter((option) => option.toLowerCase().includes(this.search().toLowerCase())),
  );
}
