import { ChangeDetectionStrategy, Component, resource, signal } from '@angular/core';
import { HlmAutocompleteImports } from '@spartan-ng/helm/autocomplete';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';

interface Movie {
  id: string;
  title: string;
  year: number;
}

@Component({
  selector: 'app-autocomplete-example-async',
  standalone: true,
  imports: [HlmAutocompleteImports, HlmSpinnerImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-autocomplete
      [(search)]="search"
      [itemToString]="itemToString"
      class="w-full max-w-[300px]"
    >
      <hlm-autocomplete-input placeholder="Search movies..." />
      <hlm-autocomplete-content *hlmAutocompletePortal>
        <hlm-autocomplete-status class="justify-start">
          @if (options.error(); as error) {
            {{ error }}
          } @else if (options.isLoading()) {
            <hlm-spinner />
            Loading...
          } @else if (search().length === 0) {
            Type to search movies.
          } @else if (options.hasValue() && options.value().length === 0) {
            No results found for "{{ search() }}".
          } @else if (options.hasValue()) {
            {{ options.value().length }} results found
          }
        </hlm-autocomplete-status>

        <div hlmAutocompleteList>
          @if (options.hasValue()) {
            @for (option of options.value(); track option.id) {
              <hlm-autocomplete-item [value]="option">
                <div class="flex flex-col gap-1 text-left">
                  <p class="font-medium">{{ option.title }}</p>
                  <p class="text-muted-foreground text-xs">{{ option.year }}</p>
                </div>
              </hlm-autocomplete-item>
            }
          }
        </div>
      </hlm-autocomplete-content>
    </hlm-autocomplete>
  `,
})
export class AutocompleteExampleAsync {
  public readonly search = signal('');

  public itemToString = (item: Movie) => item.title;

  public options = resource({
    defaultValue: [],
    params: () => ({ search: this.search() }),
    loader: async ({ params }) => {
      const search = params.search;
      if (search.length === 0) return [];
      return await this.searchMovies(search.toLowerCase());
    },
  });

  async searchMovies(query: string): Promise<Movie[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return this._topMovies.filter(
      (movie) => movie.title.toLowerCase().includes(query) || movie.year.toString().includes(query),
    );
  }

  private readonly _topMovies: Movie[] = [
    { id: '1', title: 'The Shawshank Redemption', year: 1994 },
    { id: '2', title: 'The Godfather', year: 1972 },
    { id: '3', title: 'The Dark Knight', year: 2008 },
    { id: '4', title: 'The Godfather Part II', year: 1974 },
    { id: '5', title: '12 Angry Men', year: 1957 },
    { id: '6', title: 'The Lord of the Rings: The Return of the King', year: 2003 },
    { id: '7', title: "Schindler's List", year: 1993 },
    { id: '8', title: 'Pulp Fiction', year: 1994 },
    { id: '9', title: 'Inception', year: 2010 },
    { id: '10', title: 'Fight Club', year: 1999 },
  ];
}
