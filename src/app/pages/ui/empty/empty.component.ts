import { Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { EmptyExampleDefault } from './empty-example-default';
import { EmptyExampleOutline } from './empty-example-outline';
import { EmptyExampleBackground } from './empty-example-background';
import { EmptyExampleAvatar } from './empty-example-avatar';
import { EmptyExampleAvatarGroup } from './empty-example-avatar-group';

import emptyDefaultSnippet from './empty-example-default.ts?raw' with {
  loader: 'text',
};
import emptyOutlineSnippet from './empty-example-outline.ts?raw' with {
  loader: 'text',
};
import emptyBackgroundSnippet from './empty-example-background.ts?raw' with {
  loader: 'text',
};
import emptyAvatarSnippet from './empty-example-avatar.ts?raw' with {
  loader: 'text',
};
import emptyAvatarGroupSnippet from './empty-example-avatar-group.ts?raw' with {
  loader: 'text',
};

@Component({
  selector: 'app-empty',
  standalone: true,
  imports: [
    Tabs,
    Code,
    CodePreview,
    EmptyExampleDefault,
    EmptyExampleOutline,
    EmptyExampleBackground,
    EmptyExampleAvatar,
    EmptyExampleAvatarGroup,
  ],
  template: `
    <div class="p-6 space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-4 dark:text-white">Empty</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Displays a placeholder when there is no content to show. Useful for first-time use,
          successful clearing of data, or search results with no matches.
        </p>
      </div>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">
          A standard empty state with an icon, title, description, and primary actions.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-empty-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="empty-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Outline -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Dashed Outline</h3>
        <p class="text-sm text-muted-foreground">
          Using a dashed border to define the empty area, common for upload zones or optional
          content.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-empty-example-outline />
          </div>
          <app-code secondTab [code]="outlineSnippet" fileName="empty-example-outline.ts" />
        </app-tabs>
      </section>

      <!-- Background Gradient -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Gradient Background</h3>
        <p class="text-sm text-muted-foreground">
          Add visual interest with subtle background gradients and colored accents.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-empty-example-background />
          </div>
          <app-code secondTab [code]="backgroundSnippet" fileName="empty-example-background.ts" />
        </app-tabs>
      </section>

      <!-- Avatar -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">User/Profile State</h3>
        <p class="text-sm text-muted-foreground">
          Using avatars instead of icons to represent people-related empty states.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-empty-example-avatar />
          </div>
          <app-code secondTab [code]="avatarSnippet" fileName="empty-example-avatar.ts" />
        </app-tabs>
      </section>

      <!-- Avatar Group -->
      <section class="space-y-4">
        <h3 class="text-lg font-semibold dark:text-gray-200">Team / Collaboration</h3>
        <p class="text-sm text-muted-foreground">
          Advanced layouts featuring overlapping elements and bold typography.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-empty-example-avatar-group />
          </div>
          <app-code
            secondTab
            [code]="avatarGroupSnippet"
            fileName="empty-example-avatar-group.ts"
          />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">API Reference</h3>
        <p class="text-sm text-muted-foreground">
          The Empty component is a set of styling directives to build consistent placeholder states.
        </p>

        <div class="space-y-4">
          <h4 class="text-lg font-semibold dark:text-gray-200">Helm API</h4>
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
                  <td class="py-3 font-mono">HlmEmptyDirective</td>
                  <td class="py-3 font-mono">[hlmEmpty]</td>
                  <td class="py-3">
                    Main container for the empty state. Handles flex layout and centering.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmEmptyHeaderDirective</td>
                  <td class="py-3 font-mono">[hlmEmptyHeader]</td>
                  <td class="py-3">Groups the media, title, and description.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmEmptyMediaDirective</td>
                  <td class="py-3 font-mono">[hlmEmptyMedia]</td>
                  <td class="py-3">
                    Container for the visual element (icon or image). Use
                    <code>variant="icon"</code> for standard icon styling.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmEmptyTitleDirective</td>
                  <td class="py-3 font-mono">[hlmEmptyTitle]</td>
                  <td class="py-3">Styles the main heading of the empty state.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmEmptyDescriptionDirective</td>
                  <td class="py-3 font-mono">[hlmEmptyDescription]</td>
                  <td class="py-3">Styles the supporting text below the title.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmEmptyContentDirective</td>
                  <td class="py-3 font-mono">[hlmEmptyContent]</td>
                  <td class="py-3">Container for action buttons or extra content.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Installation & Usage -->
      <section class="space-y-4 pt-4 border-t border-border">
        <h3 class="text-xl font-bold dark:text-white">Installation & Usage</h3>

        <div class="space-y-4">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            1. Installation
          </h4>
          <app-code [code]="'ng g @spartan-ng/cli:ui empty'" language="sh" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            2. Imports
          </h4>
          <app-code [code]="importsSnippet" language="ts" />
        </div>

        <div class="space-y-4 mt-6">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            3. Basic Skeleton
          </h4>
          <app-code [code]="skeletonSnippet" language="ts" />
        </div>
      </section>
    </div>
  `,
})
export class EmptyComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Empty State Component – UI Components',
      description:
        'A component to display when there is no data to show. Explore different variants like outlines, backgrounds, and avatar groups.',
    });
  }
  protected readonly defaultSnippet = emptyDefaultSnippet;
  protected readonly outlineSnippet = emptyOutlineSnippet;
  protected readonly backgroundSnippet = emptyBackgroundSnippet;
  protected readonly avatarSnippet = emptyAvatarSnippet;
  protected readonly avatarGroupSnippet = emptyAvatarGroupSnippet;

  protected readonly importsSnippet = `
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
`;

  protected readonly skeletonSnippet = `
<div hlmEmpty>
  <div hlmEmptyHeader>
    <div hlmEmptyMedia variant="icon">
      <ng-icon name="lucideFolder" />
    </div>
    <div hlmEmptyTitle>No items found</div>
    <div hlmEmptyDescription>Try adjusting your search filters.</div>
  </div>
  <div hlmEmptyContent>
    <button hlmBtn>Clear Filters</button>
  </div>
</div>
`;
}
