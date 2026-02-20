import { Component } from '@angular/core';
import { HlmSpinner } from '@spartan-ng/helm/spinner';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButton } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-spinner-example-text',
  standalone: true,
  imports: [HlmSpinner, HlmCardImports, HlmButton],
  template: `
    <div class="grid gap-6 sm:grid-cols-2">
      <section hlmCard class="p-6">
        <h4 hlmCardTitle class="mb-4">Data Processing</h4>
        <p hlmCardDescription class="mb-6">
          When your application is performing heavy background tasks, like analyzing large datasets
          or generating reports, use a spinner to keep the user informed.
        </p>
        <div class="flex items-center gap-3 text-sm text-muted-foreground">
          <hlm-spinner class="text-primary" />
          <span>Crunching the numbers, please wait...</span>
        </div>
      </section>

      <section hlmCard class="p-6 border-blue-200 dark:border-blue-900">
        <h4 hlmCardTitle class="mb-4 text-blue-600 dark:text-blue-400">Secure Connection</h4>
        <p hlmCardDescription class="mb-6">
          Establishing a secure, encrypted tunnel to your private cloud infrastructure. This usually
          takes a few seconds.
        </p>
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <hlm-spinner class="text-blue-500" />
            <span class="text-sm">Connecting to Frankfurt-DC1...</span>
          </div>
          <button hlmBtn variant="ghost" size="sm" class="text-xs">Details</button>
        </div>
      </section>

      <section hlmCard class="p-6 border-orange-200 dark:border-orange-900">
        <h4 hlmCardTitle class="mb-4 text-orange-600 dark:text-orange-400">Media Upload</h4>
        <p hlmCardDescription class="mb-6">
          Your high-resolution video is being transcoded for web delivery. You can safely close this
          window; we'll notify you when it's done.
        </p>
        <div class="space-y-3">
          <div class="flex justify-between text-xs">
            <span>Progress: 42%</span>
            <span>Est. 2m left</span>
          </div>
          <div class="h-2 w-full bg-muted rounded-full overflow-hidden">
            <div class="h-full bg-orange-500 w-[42%] transition-all"></div>
          </div>
          <div class="flex items-center gap-2 text-xs">
            <hlm-spinner class="size-3 text-orange-500" />
            <span>Transcoding 4K Source...</span>
          </div>
        </div>
      </section>

      <section hlmCard class="p-6">
        <h4 hlmCardTitle class="mb-4">AI Assistant</h4>
        <p hlmCardDescription class="mb-6">
          Spartlytic AI is scanning your logs to identify performance bottlenecks and security
          vulnerabilities.
        </p>
        <div class="p-3 bg-muted/50 rounded-lg border border-dashed flex items-start gap-3">
          <hlm-spinner class="mt-1 text-purple-500" />
          <div class="text-sm italic">
            "Searching for patterns in Auth-Service response times..."
          </div>
        </div>
      </section>
    </div>
  `,
})
export class SpinnerExampleText {}
