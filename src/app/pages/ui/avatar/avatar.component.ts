import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { AvatarExampleDefault } from './avatar-example-default';
import { AvatarExampleSizes } from './avatar-example-sizes';
import { AvatarExampleBadge } from './avatar-example-badge';
import { AvatarExampleGroup } from './avatar-example-group';
import { AvatarExampleDropdown } from './avatar-example-dropdown';

import avatarDefaultSnippet from './avatar-example-default.ts?raw' with {
  loader: 'text',
};
import avatarSizesSnippet from './avatar-example-sizes.ts?raw' with {
  loader: 'text',
};
import avatarBadgeSnippet from './avatar-example-badge.ts?raw' with {
  loader: 'text',
};
import avatarGroupSnippet from './avatar-example-group.ts?raw' with {
  loader: 'text',
};
import avatarDropdownSnippet from './avatar-example-dropdown.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    AvatarExampleDefault,
    AvatarExampleSizes,
    AvatarExampleBadge,
    AvatarExampleGroup,
    AvatarExampleDropdown,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Avatar</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          An image element with a fallback for representing the user.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">Standard avatar with image and fallback.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-avatar-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="avatar-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Sizes -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Sizes</h3>
        <p class="text-sm text-muted-foreground">
          Avatars come in three sizes: sm, default, and lg.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-avatar-example-sizes />
          </div>
          <app-code secondTab [code]="sizesSnippet" fileName="avatar-example-sizes.ts" />
        </app-tabs>
      </section>

      <!-- Badges -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Badges & Status</h3>
        <p class="text-sm text-muted-foreground">
          Add status indicators or icons using the badge component.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-avatar-example-badge />
          </div>
          <app-code secondTab [code]="badgeSnippet" fileName="avatar-example-badge.ts" />
        </app-tabs>
      </section>

      <!-- Groups -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Avatar Groups</h3>
        <p class="text-sm text-muted-foreground">
          Stack multiple avatars together using the group component.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-avatar-example-group />
          </div>
          <app-code secondTab [code]="groupSnippet" fileName="avatar-example-group.ts" />
        </app-tabs>
      </section>

      <!-- Dropdown -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Dropdown Integration</h3>
        <p class="text-sm text-muted-foreground">
          Avatars are commonly used as triggers for user menus.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-avatar-example-dropdown />
          </div>
          <app-code secondTab [code]="dropdownSnippet" fileName="avatar-example-dropdown.ts" />
        </app-tabs>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui avatar'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Imports
          </h4>
          <app-code [code]="importsSnippet" language="ts" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Basic Skeleton
          </h4>
          <app-code [code]="skeletonSnippet" language="ts" />
        </div>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>

        <!-- Brain API -->
        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Brain API</h4>
          <p class="text-sm text-muted-foreground">
            The brain directives provide the functional logic for image loading and fallbacks.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnAvatar</td>
                  <td class="py-3 font-mono">hlm-avatar, [brnAvatar]</td>
                  <td class="py-3">Main container that manages image loading states.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnAvatarImage</td>
                  <td class="py-3 font-mono">img[hlmAvatarImage], [brnAvatarImage]</td>
                  <td class="py-3">Directive for the image element. Handles error events.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">BrnAvatarFallback</td>
                  <td class="py-3 font-mono">[hlmAvatarFallback], [brnAvatarFallback]</td>
                  <td class="py-3">Displayed when the image fails to load or is not provided.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Helm API -->
        <div class="space-y-4 mt-8">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            The helm components provide the default spartan/ui styling.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Component / Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Inputs</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAvatar</td>
                  <td class="py-3 font-mono">hlm-avatar</td>
                  <td class="py-3">
                    <ul class="list-disc ml-4 space-y-1">
                      <li><code>size: 'default' | 'sm' | 'lg'</code></li>
                    </ul>
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAvatarBadge</td>
                  <td class="py-3 font-mono">hlm-avatar-badge, [hlmAvatarBadge]</td>
                  <td class="py-3">Small status indicator positioned on the avatar.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmAvatarGroup</td>
                  <td class="py-3 font-mono">hlm-avatar-group, [hlmAvatarGroup]</td>
                  <td class="py-3">Wrapper for multiple avatars with overlap styling.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class AvatarComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Avatar Component – UI Components',
      description:
        'An image element with a fallback for representing the user. Explore different sizes, badges, and dropdown integrations for avatars.',
    });
  }
  protected readonly defaultSnippet = avatarDefaultSnippet;
  protected readonly sizesSnippet = avatarSizesSnippet;
  protected readonly badgeSnippet = avatarBadgeSnippet;
  protected readonly groupSnippet = avatarGroupSnippet;
  protected readonly dropdownSnippet = avatarDropdownSnippet;

  protected readonly importsSnippet = `
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
`;

  protected readonly skeletonSnippet = `
<hlm-avatar>
  <img src="..." alt="..." hlmAvatarImage />
  <span hlmAvatarFallback>JD</span>
</hlm-avatar>
`;
}
