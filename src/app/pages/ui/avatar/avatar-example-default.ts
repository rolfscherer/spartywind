import { Component } from '@angular/core';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';

@Component({
  selector: 'app-avatar-example-default',
  standalone: true,
  imports: [HlmAvatarImports],
  template: `
    <hlm-avatar>
      <img src="https://github.com/shadcn.png" alt="@shadcn" hlmAvatarImage />
      <span hlmAvatarFallback>CN</span>
    </hlm-avatar>
  `,
})
export class AvatarExampleDefault {}
