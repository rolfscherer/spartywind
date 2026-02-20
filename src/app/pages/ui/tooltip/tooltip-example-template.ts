import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideInfo, lucidePlus, lucideShieldCheck } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmTooltipImports } from '@spartan-ng/helm/tooltip';

@Component({
  selector: 'app-tooltip-template',
  standalone: true,
  imports: [HlmButton, HlmTooltipImports, NgIcon],
  providers: [provideIcons({ lucidePlus, lucideInfo, lucideShieldCheck })],
  template: `
    <div class="flex flex-wrap items-center gap-4 py-8">
      <!-- Icon & Text -->
      <button [hlmTooltip]="tooltipWithIcon" hlmBtn variant="outline">With Icon</button>
      <ng-template #tooltipWithIcon>
        <span class="flex items-center gap-2">
          <ng-icon name="lucidePlus" class="text-sm" />
          Add new project
        </span>
      </ng-template>

      <!-- Multi-line/Rich Text -->
      <button [hlmTooltip]="richTooltip" hlmBtn variant="outline">Rich Text</button>
      <ng-template #richTooltip>
        <div class="flex flex-col gap-1 p-1">
          <span class="font-bold flex items-center gap-2">
            <ng-icon name="lucideShieldCheck" class="text-green-400" />
            Security Verified
          </span>
          <span class="text-muted-foreground">Your data is encrypted end-to-end.</span>
        </div>
      </ng-template>

      <!-- Custom Info -->
      <button [hlmTooltip]="infoTooltip" hlmBtn variant="ghost" size="icon">
        <ng-icon name="lucideInfo" class="size-5" />
      </button>
      <ng-template #infoTooltip>
        <div class="max-w-[200px]">
          Click here to learn more about our <strong>Privacy Policy</strong> and how we handle your
          information.
        </div>
      </ng-template>
    </div>
  `,
})
export class TooltipTemplateComponent {}
