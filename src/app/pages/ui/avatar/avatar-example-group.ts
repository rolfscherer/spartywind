import { Component } from '@angular/core';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';

@Component({
  selector: 'app-avatar-example-group',
  standalone: true,
  imports: [HlmAvatarImports],
  template: `
    <div class="flex flex-col gap-8">
      <!-- Standard Group -->
      <hlm-avatar-group>
        <hlm-avatar>
          <img src="https://github.com/shadcn.png" alt="@shadcn" hlmAvatarImage />
          <span hlmAvatarFallback>CN</span>
        </hlm-avatar>
        <hlm-avatar>
          <img src="https://github.com/spartan-ng.png" alt="@spartan-ng" hlmAvatarImage />
          <span hlmAvatarFallback>SN</span>
        </hlm-avatar>
        <hlm-avatar>
          <img src="https://github.com/angular.png" alt="@angular" hlmAvatarImage />
          <span hlmAvatarFallback>NG</span>
        </hlm-avatar>
        <hlm-avatar-group-count>+3</hlm-avatar-group-count>
      </hlm-avatar-group>

      <!-- Large Group -->
      <hlm-avatar-group data-size="lg">
        <hlm-avatar size="lg">
          <img src="https://github.com/shadcn.png" alt="@shadcn" hlmAvatarImage />
          <span hlmAvatarFallback>CN</span>
        </hlm-avatar>
        <hlm-avatar size="lg">
          <img src="https://github.com/spartan-ng.png" alt="@spartan-ng" hlmAvatarImage />
          <span hlmAvatarFallback>SN</span>
        </hlm-avatar>
        <hlm-avatar size="lg">
          <img src="https://github.com/angular.png" alt="@angular" hlmAvatarImage />
          <span hlmAvatarFallback>NG</span>
        </hlm-avatar>
        <hlm-avatar-group-count>+5</hlm-avatar-group-count>
      </hlm-avatar-group>
    </div>
  `,
})
export class AvatarExampleGroup {}
