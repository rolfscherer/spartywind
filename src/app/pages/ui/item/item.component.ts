import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Tabs } from '../../../components/code/tabs';
import { Code } from '../../../components/code/code';
import { CodePreview } from '../../../components/code/code-preview';
import { SeoService } from '../../../seo.server';
import { ItemExampleDefault } from './item-example-default';
import { ItemExampleVariants } from './item-example-variants';
import { ItemExampleSize } from './item-example-size';
import { ItemExampleIcon } from './item-example-icon';
import { ItemExampleAvatar } from './item-example-avatar';
import { ItemExampleImage } from './item-example-image';
import { ItemExampleGroup } from './item-example-group';
import { ItemExampleHeader } from './item-example-header';
import { ItemExampleLink } from './item-example-link';
import { ItemExampleDropdown } from './item-example-dropdown';

@Component({
  selector: 'app-item',
  imports: [
    Tabs,
    Code,
    CodePreview,
    ItemExampleDefault,
    ItemExampleVariants,
    ItemExampleSize,
    ItemExampleIcon,
    ItemExampleAvatar,
    ItemExampleImage,
    ItemExampleGroup,
    ItemExampleHeader,
    ItemExampleLink,
    ItemExampleDropdown,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6 space-y-12">
      <div>
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Item</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6 text-lg">
          A versatile component that you can use to display any content, such as a title,
          description, and actions.
        </p>
      </div>

      <!-- About -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">About</h3>
        <p class="text-muted-foreground">
          The Item component is a flexible building block for creating lists, feeds, or grids of
          content. It provides consistent spacing and typography for common patterns like titles,
          descriptions, and call-to-actions.
        </p>
      </section>

      <!-- Installation -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="installation">Installation</h3>
        <p class="text-muted-foreground">
          Run the following command to install the item component:
        </p>
        <app-tabs firstTab="nx" secondTab="ng">
          <app-code firstTab code="npx nx g @spartan-ng/cli:ui item" />
          <app-code secondTab code="ng g @spartan-ng/cli:ui item" />
        </app-tabs>
      </section>

      <!-- Usage -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200" id="usage">Usage</h3>
        <app-code [code]="usageSnippet" fileName="item-usage.ts" />
      </section>

      <!-- Default -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Default</h3>
        <p class="text-sm text-muted-foreground">A basic item with title and description.</p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-item-example-default />
          </div>
          <app-code secondTab [code]="defaultSnippet" fileName="item-example-default.ts" />
        </app-tabs>
      </section>

      <!-- Variants -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Variants</h3>
        <p class="text-sm text-muted-foreground">
          Different visual styles like outline and muted, with custom border colors.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-item-example-variants />
          </div>
          <app-code secondTab [code]="variantsSnippet" fileName="item-example-variants.ts" />
        </app-tabs>
      </section>

      <!-- Size -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Size</h3>
        <p class="text-sm text-muted-foreground">
          Supports different sizes for compact or standard layouts.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-item-example-size />
          </div>
          <app-code secondTab [code]="sizeSnippet" fileName="item-example-size.ts" />
        </app-tabs>
      </section>

      <!-- Icons -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">With Icons & Media</h3>
        <p class="text-sm text-muted-foreground">
          Integrating icons and specialized media containers for visual emphasis.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-item-example-icon />
          </div>
          <app-code secondTab [code]="iconSnippet" fileName="item-example-icon.ts" />
        </app-tabs>
      </section>

      <!-- Avatar -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Avatar</h3>
        <p class="text-sm text-muted-foreground">
          Using <code>hlm-avatar</code> within <code>hlmItemMedia</code> for user-centric items.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-item-example-avatar />
          </div>
          <app-code secondTab [code]="avatarSnippet" fileName="item-example-avatar.ts" />
        </app-tabs>
      </section>

      <!-- Image -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Image</h3>
        <p class="text-sm text-muted-foreground">
          Render items as media objects with thumbnails and status indicators.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-item-example-image />
          </div>
          <app-code secondTab [code]="imageSnippet" fileName="item-example-image.ts" />
        </app-tabs>
      </section>

      <!-- Group -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Grouped Items</h3>
        <p class="text-sm text-muted-foreground">
          Combine multiple items into a single container using <code>hlmItemGroup</code>.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-item-example-group />
          </div>
          <app-code secondTab [code]="groupSnippet" fileName="item-example-group.ts" />
        </app-tabs>
      </section>

      <!-- Header & Images -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Header & Images</h3>
        <p class="text-sm text-muted-foreground">
          Using <code>hlmItemHeader</code> to display rich media like project thumbnails.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-item-example-header />
          </div>
          <app-code secondTab [code]="headerSnippet" fileName="item-example-header.ts" />
        </app-tabs>
      </section>

      <!-- Link -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Link</h3>
        <p class="text-sm text-muted-foreground">
          Items can be rendered as anchor elements for navigation.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-item-example-link />
          </div>
          <app-code secondTab [code]="linkSnippet" fileName="item-example-link.ts" />
        </app-tabs>
      </section>

      <!-- Dropdown -->
      <section class="space-y-4">
        <h3 class="text-xl font-semibold dark:text-gray-200">Dropdown Integration</h3>
        <p class="text-sm text-muted-foreground">
          Using items within dropdown menus for rich selection options.
        </p>
        <app-tabs firstTab="Preview" secondTab="Code">
          <div appCodePreview firstTab>
            <app-item-example-dropdown />
          </div>
          <app-code secondTab [code]="dropdownSnippet" fileName="item-example-dropdown.ts" />
        </app-tabs>
      </section>

      <!-- API Reference -->
      <section class="space-y-6 pt-8 border-t border-border">
        <h3 class="text-2xl font-bold dark:text-white">API Reference</h3>

        <div class="space-y-4">
          <h4 class="text-xl font-semibold dark:text-gray-200 text-primary">Helm API</h4>
          <p class="text-sm text-muted-foreground">
            Item components use a modular set of directives to build complex layouts.
          </p>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-border">
                  <th class="py-2 font-semibold">Class / Directive</th>
                  <th class="py-2 font-semibold">Selector</th>
                  <th class="py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmItem</td>
                  <td class="py-3 font-mono">[hlmItem]</td>
                  <td class="py-3 text-muted-foreground">
                    Main container for the item. Supports <code>variant</code> and
                    <code>size</code>.
                  </td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmItemContent</td>
                  <td class="py-3 font-mono">[hlmItemContent]</td>
                  <td class="py-3 text-muted-foreground">Main body area for text content.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmItemTitle</td>
                  <td class="py-3 font-mono">[hlmItemTitle]</td>
                  <td class="py-3 text-muted-foreground">Styled title element.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmItemDescription</td>
                  <td class="py-3 font-mono">[hlmItemDescription]</td>
                  <td class="py-3 text-muted-foreground">Styled description element.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmItemMedia</td>
                  <td class="py-3 font-mono">[hlmItemMedia]</td>
                  <td class="py-3 text-muted-foreground">Container for icons or small images.</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="py-3 font-mono">HlmItemActions</td>
                  <td class="py-3 font-mono">[hlmItemActions]</td>
                  <td class="py-3 text-muted-foreground">Area for action buttons or links.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class ItemComponent {
  private readonly seo = inject(SeoService);
  constructor() {
    this.seo.updateMeta({
      title: 'Item Component – UI Components',
      description:
        'A versatile component used to display content such as titles, descriptions, and actions. Explore different variants, sizes, and layout options.',
    });
  }
  protected readonly usageSnippet = `
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  imports: [HlmItemImports],
  template: \`
    <div hlmItem>
      <div hlmItemContent>
        <div hlmItemTitle>Title</div>
        <p hlmItemDescription>Description</p>
      </div>
    </div>
  \`,
})
export class MyComponent {}
  `;

  protected readonly defaultSnippet = `
import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-default',
  imports: [HlmItemImports, HlmButton],
  template: \`
    <div hlmItem class="max-w-md">
      <div hlmItemContent>
        <div hlmItemTitle>Standard Account</div>
        <p hlmItemDescription>Access to basic features and community support.</p>
      </div>
      <div hlmItemActions>
        <button hlmBtn variant="outline" size="sm">Manage</button>
      </div>
    </div>
  \`,
})
export class ItemExampleDefault {}
  `;

  protected readonly variantsSnippet = `
import { Component } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-variants',
  imports: [HlmItemImports, HlmButton],
  template: \`
    <div class="flex w-full max-w-md flex-col gap-6">
      <div hlmItem>
        <div hlmItemContent>
          <div hlmItemTitle>Default Variant</div>
          <p hlmItemDescription>The standard look for regular content items.</p>
        </div>
      </div>

      <div hlmItem variant="outline" class="border-blue-200 dark:border-blue-800">
        <div hlmItemContent>
          <div hlmItemTitle class="text-blue-600 dark:text-blue-400">Outline Variant</div>
          <p hlmItemDescription>A bordered style that emphasizes the item boundaries.</p>
        </div>
      </div>

      <div hlmItem variant="muted">
        <div hlmItemContent>
          <div hlmItemTitle class="text-muted-foreground">Muted Variant</div>
          <p hlmItemDescription>Subtle appearance for less important background information.</p>
        </div>
      </div>
    </div>
  \`,
})
export class ItemExampleVariants {}
  `;

  protected readonly sizeSnippet = `
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBadgeCheck, lucideChevronRight } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-size',
  imports: [HlmItemImports, HlmButton, NgIcon, HlmIcon],
  providers: [provideIcons({ lucideBadgeCheck, lucideChevronRight })],
  template: \`
    <div class="flex w-full max-w-md flex-col gap-6">
      <div hlmItem variant="outline">
        <div hlmItemContent>
          <div hlmItemTitle>Default Item Size</div>
          <p hlmItemDescription>The standard size suitable for most list views.</p>
        </div>
      </div>

      <a hlmItem variant="outline" size="sm" href="javascript:void(0)">
        <div hlmItemMedia>
          <ng-icon hlm name="lucideBadgeCheck" class="text-green-500" size="sm" />
        </div>
        <div hlmItemContent>
          <div hlmItemTitle>Verification Successful</div>
        </div>
        <div hlmItemActions>
          <ng-icon hlm name="lucideChevronRight" size="xs" />
        </div>
      </a>
    </div>
  \`,
})
export class ItemExampleSize {}
  `;

  protected readonly iconSnippet = `
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideShieldAlert, lucideInfo } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-icon',
  imports: [HlmItemImports, HlmButton, NgIcon, HlmIcon],
  providers: [provideIcons({ lucideShieldAlert, lucideInfo })],
  template: \`
    <div class="flex w-full max-w-lg flex-col gap-6">
      <div hlmItem variant="outline" class="border-amber-200 bg-amber-50/30">
        <div hlmItemMedia variant="icon" class="bg-amber-100 text-amber-600">
          <ng-icon hlm name="lucideShieldAlert" size="sm" />
        </div>
        <div hlmItemContent>
          <div hlmItemTitle>Security Alert</div>
          <p hlmItemDescription>New login detected from an unrecognized device.</p>
        </div>
      </div>
    </div>
  \`,
})
export class ItemExampleIcon {}
  `;

  protected readonly headerSnippet = `
import { Component } from '@angular/core';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-header',
  imports: [HlmItemImports],
  template: \`
    <div hlmItemGroup class="flex w-full max-w-xl flex-col gap-6">
      <div hlmItemGroup class="grid grid-cols-3 gap-4">
        @for (project of _projects; track project.name) {
          <div hlmItem variant="outline">
            <div hlmItemHeader>
              <img
                [src]="project.image"
                [alt]="project.name"
                width="128"
                height="128"
                class="aspect-square w-full rounded-sm object-cover"
              />
            </div>
            <div hlmItemContent>
              <div hlmItemTitle>{{ project.name }}</div>
              <p hlmItemDescription>{{ project.description }}</p>
            </div>
          </div>
        }
      </div>
    </div>
  \`,
})
export class ItemExampleHeader {
  protected readonly _projects = [
    {
      name: 'Alpha Stream',
      description: 'Everyday tasks and UI generation.',
      image: 'https://images.unsplash.com/photo-1650804068570-7fb2e3dbf888?q=80&w=640&auto=format&fit=crop',
    },
    {
      name: 'Nexus Code',
      description: 'Advanced thinking or reasoning.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=640&auto=format&fit=crop',
    },
    {
      name: 'Sentient AI',
      description: 'Open Source model for everyone.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=640&auto=format&fit=crop',
    },
  ];
}
  `;

  protected readonly avatarSnippet = `
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-avatar',
  imports: [HlmItemImports, HlmButton, HlmAvatarImports, NgIcon, HlmIcon],
  providers: [provideIcons({ lucidePlus })],
  template: \`
    <div class="flex w-full max-w-lg flex-col gap-6">
      <div hlmItem variant="outline">
        <div hlmItemMedia>
          <hlm-avatar class="size-10">
            <img hlmAvatarImage src="https://github.com/evilrabbit.png" alt="Evil Rabbit" />
            <span hlmAvatarFallback>ER</span>
          </hlm-avatar>
        </div>
        <div hlmItemContent>
          <div hlmItemTitle>Evil Rabbit</div>
          <p hlmItemDescription>Last seen 5 months ago</p>
        </div>
      </div>
    </div>
  \`,
})
export class ItemExampleAvatar {}
  `;

  protected readonly imageSnippet = `
import { Component } from '@angular/core';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-image',
  imports: [HlmItemImports],
  template: \`
    <div hlmItemGroup class="flex w-full max-w-md flex-col gap-4">
      @for (song of _songs; track song.title) {
        <a hlmItem variant="outline" role="listitem" href="javascript:void(0)">
          <div hlmItemMedia variant="image">
            <img [src]="'https://avatar.vercel.sh/' + song.title" [alt]="song.title" width="32" height="32" />
          </div>
          <div hlmItemContent>
            <div hlmItemTitle>{{ song.title }}</div>
            <p hlmItemDescription>{{ song.artist }}</p>
          </div>
        </a>
      }
    </div>
  \`,
})
export class ItemExampleImage {}
  `;

  protected readonly groupSnippet = `
import { Component } from '@angular/core';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-group',
  imports: [HlmItemImports],
  template: \`
    <div hlmItemGroup class="flex w-full max-w-md flex-col">
      @for (person of _people; track person.username; let last = $last) {
        <div hlmItem>
          <div hlmItemContent>
            <div hlmItemTitle>{{ person.username }}</div>
            <p hlmItemDescription>{{ person.email }}</p>
          </div>
        </div>
        @if (!last) {
          <div hlmItemSeparator></div>
        }
      }
    </div>
  \`,
})
export class ItemExampleGroup {}
  `;

  protected readonly linkSnippet = `
import { Component } from '@angular/core';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-link',
  imports: [HlmItemImports],
  template: \`
    <a hlmItem href="javascript:void(0)">
      <div hlmItemContent>
        <div hlmItemTitle>Visit our documentation</div>
        <p hlmItemDescription>Learn how to get started.</p>
      </div>
    </a>
  \`,
})
export class ItemExampleLink {}
  `;

  protected readonly dropdownSnippet = `
import { Component } from '@angular/core';
import { HlmItemImports } from '@spartan-ng/helm/item';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';

@Component({
  selector: 'app-item-example-dropdown',
  imports: [HlmItemImports, HlmDropdownMenuImports],
  template: \`
    <button hlmBtn variant="outline" [hlmDropdownMenuTrigger]="menu">Open Menu</button>
    <ng-template #menu>
      <hlm-dropdown-menu>
        <div hlmDropdownMenuItem class="p-0">
           <div hlmItem size="sm">
             <div hlmItemContent>
               <div hlmItemTitle>User Profile</div>
             </div>
           </div>
        </div>
      </hlm-dropdown-menu>
    </ng-template>
  \`,
})
export class ItemExampleDropdown {}
  `;
}
