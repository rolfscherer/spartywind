import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown, lucideSettings, lucideUser } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmNavigationMenuImports } from '@spartan-ng/helm/navigation-menu';

@Component({
  selector: 'app-navigation-menu-example-controlled',
  imports: [HlmNavigationMenuImports, NgIcon, HlmIcon, HlmButton],
  providers: [provideIcons({ lucideChevronDown, lucideSettings, lucideUser })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-4">
      <div class="flex gap-2">
        <button hlmBtn variant="outline" size="sm" (click)="val.set('profile')">
          Open Profile
        </button>
        <button hlmBtn variant="outline" size="sm" (click)="val.set('settings')">
          Open Settings
        </button>
        <button hlmBtn variant="ghost" size="sm" (click)="val.set('')">Close All</button>
      </div>

      <nav hlmNavigationMenu [value]="val()">
        <ul hlmNavigationMenuList>
          <li hlmNavigationMenuItem value="profile">
            <button hlmNavigationMenuTrigger>
              <ng-icon hlm name="lucideUser" class="mr-2" />
              Account
              <ng-icon
                hlm
                name="lucideChevronDown"
                class="ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180"
              />
            </button>
            <hlm-navigation-menu-content *hlmNavigationMenuPortal>
              <ul class="grid w-[200px] p-2">
                <li>
                  <a hlmNavigationMenuLink href="#" class="block p-2 hover:bg-accent rounded-md"
                    >View Profile</a
                  >
                  <a hlmNavigationMenuLink href="#" class="block p-2 hover:bg-accent rounded-md"
                    >Billing</a
                  >
                </li>
              </ul>
            </hlm-navigation-menu-content>
          </li>

          <li hlmNavigationMenuItem value="settings">
            <button hlmNavigationMenuTrigger>
              <ng-icon hlm name="lucideSettings" class="mr-2" />
              Settings
              <ng-icon
                hlm
                name="lucideChevronDown"
                class="ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180"
              />
            </button>
            <hlm-navigation-menu-content *hlmNavigationMenuPortal>
              <ul class="grid w-[200px] p-2">
                <li>
                  <a hlmNavigationMenuLink href="#" class="block p-2 hover:bg-accent rounded-md"
                    >General</a
                  >
                  <a hlmNavigationMenuLink href="#" class="block p-2 hover:bg-accent rounded-md"
                    >Security</a
                  >
                </li>
              </ul>
            </hlm-navigation-menu-content>
          </li>
        </ul>
      </nav>

      <p class="text-xs text-muted-foreground italic">
        Current value: <span class="font-mono font-bold text-blue-600">{{ val() || 'none' }}</span>
      </p>
    </div>
  `,
})
export class NavigationMenuExampleControlled {
  public readonly val = signal('');
}
