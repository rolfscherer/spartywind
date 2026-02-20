import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown } from '@ng-icons/lucide';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-dropdown',
  imports: [HlmItemImports, HlmButton, HlmAvatarImports, NgIcon, HlmIcon, HlmDropdownMenuImports],
  providers: [
    provideIcons({
      lucideChevronDown,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-64 w-full max-w-md flex-col items-center justify-start pt-10">
      <button hlmBtn variant="outline" size="sm" [hlmDropdownMenuTrigger]="people" class="w-fit">
        Select Contributor
        <ng-icon hlm name="lucideChevronDown" class="ml-2" />
      </button>
      <ng-template #people>
        <hlm-dropdown-menu class="w-72">
          @for (person of _people; track person.email) {
            <div hlmDropdownMenuItem class="p-0">
              <div hlmItem size="sm" class="w-full p-2">
                <div hlmItemMedia>
                  <hlm-avatar class="size-8">
                    <img
                      hlmAvatarImage
                      [src]="person.avatar"
                      [alt]="person.username"
                      class="grayscale"
                    />
                    <span hlmAvatarFallback>
                      {{ person.username.charAt(0).toUpperCase() }}
                    </span>
                  </hlm-avatar>
                </div>
                <div hlmItemContent class="gap-0.5">
                  <div hlmItemTitle>{{ person.username }}</div>
                  <p hlmItemDescription>{{ person.email }}</p>
                </div>
              </div>
            </div>
          }
        </hlm-dropdown-menu>
      </ng-template>
    </div>
  `,
})
export class ItemExampleDropdown {
  protected readonly _people = [
    {
      username: 'spartan-ng',
      avatar: 'https://github.com/spartan-ng.png',
      email: 'spartan@ng.com',
    },
    {
      username: 'maxleiter',
      avatar: 'https://github.com/maxleiter.png',
      email: 'maxleiter@vercel.com',
    },
    {
      username: 'evilrabbit',
      avatar: 'https://github.com/evilrabbit.png',
      email: 'evilrabbit@vercel.com',
    },
  ];
}
