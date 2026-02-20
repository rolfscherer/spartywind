import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmItemImports } from '@spartan-ng/helm/item';

@Component({
  selector: 'app-item-example-header',
  imports: [HlmItemImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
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
  `,
})
export class ItemExampleHeader {
  protected readonly _projects = [
    {
      name: 'Alpha Stream',
      description: 'Everyday tasks and UI generation.',
      image:
        'https://images.unsplash.com/photo-1650804068570-7fb2e3dbf888?q=80&w=640&auto=format&fit=crop',
    },
    {
      name: 'Nexus Code',
      description: 'Advanced thinking or reasoning.',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=640&auto=format&fit=crop',
    },
    {
      name: 'Sentient AI',
      description: 'Open Source model for everyone.',
      image:
        'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=640&auto=format&fit=crop',
    },
  ];
}
