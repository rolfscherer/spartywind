import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus, lucideCheck, lucideX } from '@ng-icons/lucide';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';

@Component({
  selector: 'app-avatar-example-badge',
  standalone: true,
  imports: [HlmAvatarImports, NgIcon],
  providers: [provideIcons({ lucidePlus, lucideCheck, lucideX })],
  template: `
    <div class="flex items-center gap-6">
      <!-- Default Badge (Status) -->
      <hlm-avatar>
        <img src="https://github.com/angular.png" alt="@angular" hlmAvatarImage />
        <span hlmAvatarFallback>NG</span>
        <hlm-avatar-badge class="bg-green-500" />
      </hlm-avatar>

      <!-- Badge with Icon -->
      <hlm-avatar size="lg">
        <img src="https://github.com/spartan-ng.png" alt="@spartan-ng" hlmAvatarImage />
        <span hlmAvatarFallback>SN</span>
        <hlm-avatar-badge class="bg-blue-500">
          <ng-icon name="lucidePlus" class="text-white" />
        </hlm-avatar-badge>
      </hlm-avatar>

      <!-- Destructive Badge -->
      <hlm-avatar>
        <span class="bg-zinc-200 text-zinc-700 font-bold" hlmAvatarFallback>JD</span>
        <hlm-avatar-badge class="bg-red-500">
          <ng-icon name="lucideX" class="text-white" />
        </hlm-avatar-badge>
      </hlm-avatar>
    </div>
  `,
})
export class AvatarExampleBadge {}
