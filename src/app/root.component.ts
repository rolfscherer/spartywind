import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HlmToaster } from '@spartan-ng/helm/sonner';

@Component({
  selector: 'app-root', // We use app-root as it's the standard and expected in index.html
  standalone: true,
  imports: [RouterOutlet, HlmToaster],
  template: `
    <router-outlet />
    @defer (on idle) {
      <hlm-toaster />
    }
  `,
})
export class RootComponent {}
