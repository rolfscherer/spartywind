import { Component } from '@angular/core';
import { toast } from 'ngx-sonner';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmToaster } from '@spartan-ng/helm/sonner';

@Component({
  selector: 'app-sonner-example-text',
  standalone: true,
  imports: [HlmButton, HlmToaster],
  template: `
    <hlm-toaster />
    <div class="flex flex-col gap-4 max-w-sm">
      <div class="p-4 border rounded-lg bg-card">
        <h4 class="font-medium mb-2">Spartan UI Integration</h4>
        <p class="text-sm text-muted-foreground mb-4">
          Learn how to use Sonner with Spartan UI for elegant notifications.
        </p>
        <button hlmBtn size="sm" (click)="showSpartan()">Try Spartan Toast</button>
      </div>

      <div class="p-4 border rounded-lg bg-card">
        <h4 class="font-medium mb-2">Tailwind CSS Styling</h4>
        <p class="text-sm text-muted-foreground mb-4">
          Toasts are fully themeable using Tailwind CSS utility classes.
        </p>
        <button hlmBtn size="sm" variant="secondary" (click)="showTailwind()">
          Try Tailwind Toast
        </button>
      </div>
    </div>
  `,
})
export class SonnerExampleText {
  showSpartan() {
    toast('Spartan UI is Awesome', {
      description: 'The easiest way to build beautiful Angular apps.',
    });
  }

  showTailwind() {
    toast('Styled with Tailwind', {
      description: 'Utility-first CSS makes it easy to customize your UI.',
    });
  }
}
