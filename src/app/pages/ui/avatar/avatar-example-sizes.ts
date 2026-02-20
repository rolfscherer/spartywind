import { Component } from '@angular/core';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';

@Component({
  selector: 'app-avatar-example-sizes',
  standalone: true,
  imports: [HlmAvatarImports],
  template: `
    <div class="flex items-center gap-4">
      <hlm-avatar size="sm">
        <img src="https://github.com/spartan-ng.png" alt="@spartan-ng" hlmAvatarImage />
        <span class="bg-sky-500 text-sky-50" hlmAvatarFallback>SN</span>
      </hlm-avatar>

      <hlm-avatar size="default">
        <img src="https://github.com/spartan-ng.png" alt="@spartan-ng" hlmAvatarImage />
        <span class="bg-sky-500 text-sky-50" hlmAvatarFallback>SN</span>
      </hlm-avatar>

      <hlm-avatar size="lg">
        <img src="https://github.com/spartan-ng.png" alt="@spartan-ng" hlmAvatarImage />
        <span class="bg-sky-500 text-sky-50" hlmAvatarFallback>SN</span>
      </hlm-avatar>
    </div>
  `,
})
export class AvatarExampleSizes {}
