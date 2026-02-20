import { ChangeDetectionStrategy, Component, computed, resource, signal } from '@angular/core';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';

interface DirectoryUser {
  id: string;
  name: string;
  username: string;
  email: string;
  title: string;
}

@Component({
  selector: 'app-combobox-example-async',
  standalone: true,
  imports: [HlmComboboxImports, HlmSpinnerImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-combobox [(search)]="search" [itemToString]="itemToString">
      <hlm-combobox-input placeholder="Assign reviewer" showClear />
      <hlm-combobox-content *hlmComboboxPortal>
        @if (showStatus()) {
          <hlm-combobox-status>
            @if (users.error(); as error) {
              {{ error }}
            } @else if (users.isLoading()) {
              <hlm-spinner hlm class="mr-2" />
              Searching...
            } @else if (search().length === 0) {
              Type to search users.
            } @else {
              No matches found for "{{ search() }}".
            }
          </hlm-combobox-status>
        }
        @if (!users.isLoading()) {
          <hlm-combobox-empty>Try a different search term.</hlm-combobox-empty>
        }
        <div hlmComboboxList>
          @if (users.hasValue()) {
            @for (user of users.value(); track user.id) {
              <hlm-combobox-item [value]="user">
                <div class="flex flex-col">
                  <span class="font-medium">{{ user.name }}</span>
                  <span class="text-xs text-muted-foreground">{{ user.title }}</span>
                </div>
              </hlm-combobox-item>
            }
          }
        </div>
      </hlm-combobox-content>
    </hlm-combobox>
  `,
})
export class ComboboxExampleAsync {
  public search = signal('');
  public itemToString = (user: DirectoryUser) => user.name;

  public users = resource({
    defaultValue: [],
    params: () => ({ search: this.search() }),
    loader: async ({ params }) => {
      const search = params.search;
      if (search.length < 2) {
        return [];
      }
      return await this.searchUsers(search);
    },
  });

  public showStatus = computed(
    () =>
      this.users.error() ||
      this.users.isLoading() ||
      this.search().length < 2 ||
      (this.users.hasValue() && this.users.value().length === 0),
  );

  async searchUsers(query: string): Promise<DirectoryUser[]> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const q = query.toLowerCase();
    return this._allUsers.filter(
      (user) =>
        user.name.toLowerCase().includes(q) ||
        user.username.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q) ||
        user.title.toLowerCase().includes(q),
    );
  }

  private readonly _allUsers: DirectoryUser[] = [
    {
      id: 'leslie-alexander',
      name: 'Leslie Alexander',
      username: 'leslie',
      email: 'leslie.alexander@example.com',
      title: 'Product Manager',
    },
    {
      id: 'kathryn-murphy',
      name: 'Kathryn Murphy',
      username: 'kathryn',
      email: 'kathryn.murphy@example.com',
      title: 'Marketing Lead',
    },
    {
      id: 'courtney-henry',
      name: 'Courtney Henry',
      username: 'courtney',
      email: 'courtney.henry@example.com',
      title: 'Design Systems',
    },
    {
      id: 'michael-foster',
      name: 'Michael Foster',
      username: 'michael',
      email: 'michael.foster@example.com',
      title: 'Engineering Manager',
    },
    {
      id: 'lindsay-walton',
      name: 'Lindsay Walton',
      username: 'lindsay',
      email: 'lindsay.walton@example.com',
      title: 'Product Designer',
    },
    {
      id: 'tom-cook',
      name: 'Tom Cook',
      username: 'tom',
      email: 'tom.cook@example.com',
      title: 'Frontend Engineer',
    },
  ];
}
