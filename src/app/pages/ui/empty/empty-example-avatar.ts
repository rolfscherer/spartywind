import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMessageCircle } from '@ng-icons/lucide';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';

@Component({
  selector: 'app-empty-example-avatar',
  standalone: true,
  imports: [NgIcon, HlmButton, HlmEmptyImports, HlmAvatarImports],
  providers: [provideIcons({ lucideMessageCircle })],
  template: `
    <div hlmEmpty class="p-10 border rounded-2xl bg-muted/5">
      <div hlmEmptyHeader>
        <div hlmEmptyMedia>
          <hlm-avatar class="size-20 border-4 border-background shadow-xl">
            <img src="/assets/avatar.png" alt="User avatar" hlmAvatarImage />
            <span class="bg-primary text-primary-foreground" hlmAvatarFallback>JD</span>
          </hlm-avatar>
        </div>
        <div hlmEmptyTitle class="text-2xl mt-4">User is Offline</div>
        <div hlmEmptyDescription class="max-w-xs">
          John Doe is currently away. You can leave a message and they will be notified when they
          return.
        </div>
      </div>
      <div hlmEmptyContent>
        <button hlmBtn class="rounded-full px-8">
          <ng-icon hlm name="lucideMessageCircle" class="mr-2" />
          Send Message
        </button>
      </div>
    </div>
  `,
})
export class EmptyExampleAvatar {}
