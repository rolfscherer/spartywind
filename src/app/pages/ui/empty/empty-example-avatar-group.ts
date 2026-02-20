import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus, lucideUsers } from '@ng-icons/lucide';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';

@Component({
  selector: 'app-empty-example-avatar-group',
  standalone: true,
  imports: [NgIcon, HlmButton, HlmEmptyImports, HlmAvatarImports],
  providers: [provideIcons({ lucidePlus, lucideUsers })],
  template: `
    <div hlmEmpty class="bg-muted/20 border-2 border-dotted rounded-3xl p-12">
      <div hlmEmptyHeader>
        <div hlmEmptyMedia>
          <div
            class="flex -space-x-4 items-center justify-center [&>hlm-avatar]:size-16 [&>hlm-avatar]:ring-4 [&>hlm-avatar]:ring-background [&>hlm-avatar]:grayscale hover:[&>hlm-avatar]:grayscale-0 transition-all duration-500"
          >
            <hlm-avatar>
              <img src="https://picsum.photos/200?random=1" alt="Member 1" hlmAvatarImage />
              <span class="bg-blue-500 text-white" hlmAvatarFallback>M1</span>
            </hlm-avatar>
            <hlm-avatar>
              <img src="https://picsum.photos/200?random=2" alt="Member 2" hlmAvatarImage />
              <span class="bg-green-500 text-white" hlmAvatarFallback>M2</span>
            </hlm-avatar>
            <hlm-avatar>
              <img src="https://picsum.photos/200?random=3" alt="Member 3" hlmAvatarImage />
              <span class="bg-purple-500 text-white" hlmAvatarFallback>M3</span>
            </hlm-avatar>
            <div
              class="size-16 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold border-4 border-background z-10"
            >
              +
            </div>
          </div>
        </div>
        <div hlmEmptyTitle class="text-3xl font-extrabold tracking-tight mt-6">No Team Members</div>
        <div hlmEmptyDescription class="max-w-md text-base">
          This project is looking a bit lonely. Invite your team members to start collaborating,
          sharing files, and crushing goals together.
        </div>
      </div>
      <div hlmEmptyContent class="mt-8">
        <button hlmBtn size="lg" class="rounded-full shadow-blue-500/25 shadow-lg">
          <ng-icon hlm name="lucidePlus" class="mr-2" />
          Invite Your Team
        </button>
      </div>
    </div>
  `,
})
export class EmptyExampleAvatarGroup {}
