import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLayout, lucideShieldCheck, lucideCode } from '@ng-icons/lucide';
import { HlmToggle } from '@spartan-ng/helm/toggle';

@Component({
  selector: 'app-toggle-example-text',
  standalone: true,
  imports: [HlmToggle, NgIcon],
  providers: [provideIcons({ lucideLayout, lucideShieldCheck, lucideCode })],
  template: `
    <div class="space-y-6">
      <div class="p-4 rounded-lg border bg-muted/30">
        <h4 class="text-sm font-semibold mb-3">Development Tools</h4>
        <div class="flex flex-wrap gap-3">
          <button hlmToggle variant="outline" class="w-full sm:w-auto justify-start">
            <ng-icon name="lucideLayout" class="mr-2 h-4 w-4" />
            Grid Overlay
          </button>
          <button hlmToggle variant="outline" class="w-full sm:w-auto justify-start">
            <ng-icon name="lucideCode" class="mr-2 h-4 w-4" />
            Source View
          </button>
        </div>
        <p class="text-xs text-muted-foreground mt-3">
          Toggles are perfect for binary states in application toolbars or settings.
        </p>
      </div>

      <div class="p-4 rounded-lg border bg-muted/30">
        <h4 class="text-sm font-semibold mb-3">Security Preferences</h4>
        <button
          hlmToggle
          variant="outline"
          class="w-full sm:w-auto justify-start data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
        >
          <ng-icon name="lucideShieldCheck" class="mr-2 h-4 w-4" />
          Enhanced Protection
        </button>
        <p class="text-xs text-muted-foreground mt-3">
          Combine Spartan UI with Tailwind utility classes to create distinct active states.
        </p>
      </div>
    </div>
  `,
})
export class ToggleExampleText {}
