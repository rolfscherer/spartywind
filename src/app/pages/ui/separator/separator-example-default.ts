import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmSeparator } from '@spartan-ng/helm/separator';

@Component({
  selector: 'app-separator-example-default',
  imports: [HlmSeparator],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-md p-6 bg-card rounded-xl border shadow-sm">
      <div class="space-y-1">
        <h4 class="text-sm font-semibold leading-none tracking-tight">Radix Primitives</h4>
        <p class="text-sm text-muted-foreground italic">
          An open-source UI component library for building high-quality design systems.
        </p>
      </div>
      <hlm-separator class="my-4" />
      <div class="flex h-5 items-center space-x-4 text-sm font-medium">
        <div class="hover:text-blue-600 transition-colors cursor-pointer">Blog</div>
        <hlm-separator orientation="vertical" />
        <div class="hover:text-blue-600 transition-colors cursor-pointer">Docs</div>
        <hlm-separator orientation="vertical" />
        <div class="hover:text-blue-600 transition-colors cursor-pointer">Source</div>
      </div>
    </div>
  `,
})
export class SeparatorExampleDefault {}
