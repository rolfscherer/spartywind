import { Component } from '@angular/core';
import { HlmCarouselImports } from '@spartan-ng/helm/carousel';
import Autoplay from 'embla-carousel-autoplay';

@Component({
  selector: 'app-carousel-example-autoplay',
  standalone: true,
  imports: [HlmCarouselImports],
  template: `
    <div class="flex w-full items-center justify-center p-4">
      <hlm-carousel class="w-full max-w-2xl" [plugins]="autoplay">
        <hlm-carousel-content>
          @for (src of imageSources; track src) {
            <hlm-carousel-item>
              <div class="p-1">
                <img [src]="src" alt="Carousel Image" class="w-full h-64 object-cover rounded-md" />
              </div>
            </hlm-carousel-item>
          }
        </hlm-carousel-content>
        <button hlm-carousel-previous>
          <span class="sr-only">Previous slide</span>
        </button>
        <button hlm-carousel-next>
          <span class="sr-only">Next slide</span>
        </button>
      </hlm-carousel>
    </div>
  `,
})
export class CarouselExampleAutoplay {
  protected readonly imageSources = [
    'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1535025183041-0991a977e25b?w=300&dpr=2&q=80',
  ];
  protected readonly autoplay = [Autoplay({ delay: 3000 })];
}
