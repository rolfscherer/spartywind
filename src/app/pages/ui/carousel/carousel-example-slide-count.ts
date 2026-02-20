import { Component } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmCarouselImports } from '@spartan-ng/helm/carousel';

@Component({
  selector: 'app-carousel-example-slide-count',
  standalone: true,
  imports: [HlmCarouselImports, HlmCardImports],
  template: `
    <div class="flex w-full items-center justify-center p-4">
      <hlm-carousel class="w-full max-w-xs">
        <hlm-carousel-content>
          @for (item of items; track item) {
            <hlm-carousel-item>
              <div class="p-1">
                <section hlmCard>
                  <p hlmCardContent class="flex aspect-square items-center justify-center p-6">
                    <span class="text-4xl font-semibold">{{ item }}</span>
                  </p>
                </section>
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
        <hlm-carousel-slide-display class="mt-1 flex justify-end" />
      </hlm-carousel>
    </div>
  `,
})
export class CarouselExampleSlideCount {
  public items = Array.from({ length: 5 }, (_, i) => i + 1);
}
