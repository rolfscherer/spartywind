import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-variants',
  imports: [HlmItemImports, HlmButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex w-full max-w-md flex-col gap-6">
      <!-- Default -->
      <div hlmItem>
        <div hlmItemContent>
          <div hlmItemTitle>Default Variant</div>
          <p hlmItemDescription>The standard look for regular content items.</p>
        </div>
        <div hlmItemActions>
          <button hlmBtn variant="ghost" size="sm">View</button>
        </div>
      </div>

      <!-- Outline -->
      <div hlmItem variant="outline" class="border-blue-200 dark:border-blue-800">
        <div hlmItemContent>
          <div hlmItemTitle class="text-blue-600 dark:text-blue-400">Outline Variant</div>
          <p hlmItemDescription>A bordered style that emphasizes the item boundaries.</p>
        </div>
        <div hlmItemActions>
          <button hlmBtn variant="outline" size="sm" class="text-blue-600">Open</button>
        </div>
      </div>

      <!-- Muted -->
      <div hlmItem variant="muted">
        <div hlmItemContent>
          <div hlmItemTitle class="text-muted-foreground">Muted Variant</div>
          <p hlmItemDescription>Subtle appearance for less important background information.</p>
        </div>
        <div hlmItemActions>
          <button hlmBtn variant="secondary" size="sm">Archive</button>
        </div>
      </div>

      <!-- Destructive / Custom Error -->
      <div hlmItem variant="outline" class="border-destructive/50 bg-destructive/5">
        <div hlmItemContent>
          <div hlmItemTitle class="text-destructive font-bold">Risk Warning</div>
          <p hlmItemDescription>
            This action might lead to data loss. Please proceed with caution.
          </p>
        </div>
        <div hlmItemActions>
          <button hlmBtn variant="destructive" size="sm">Fix Now</button>
        </div>
      </div>
    </div>
  `,
})
export class ItemExampleVariants {}
