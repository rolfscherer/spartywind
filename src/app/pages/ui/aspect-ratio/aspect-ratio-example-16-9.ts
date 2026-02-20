import { Component } from '@angular/core';
import { HlmAspectRatioImports } from '@spartan-ng/helm/aspect-ratio';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-aspect-ratio-example-16-9',
  imports: [HlmAspectRatioImports, NgOptimizedImage],
  template: `
    <div class="max-w-xl overflow-hidden rounded-xl drop-shadow">
      <div [hlmAspectRatio]="16 / 9">
        <img
          ngSrc="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1000&q=80"
          alt="Nature landscape"
          fill
        />
      </div>
    </div>
  `,
})
export class AspectRatioExample169 {}
