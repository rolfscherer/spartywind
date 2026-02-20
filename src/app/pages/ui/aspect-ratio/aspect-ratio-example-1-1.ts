import { Component } from '@angular/core';
import { HlmAspectRatioImports } from '@spartan-ng/helm/aspect-ratio';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-aspect-ratio-example-1-1',
  imports: [HlmAspectRatioImports, NgOptimizedImage],
  template: `
    <div class="w-full max-w-xl overflow-hidden rounded-md border shadow-sm relative group">
      <div [hlmAspectRatio]="1">
        <img
          ngSrc="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1000&q=80"
          alt="Mountain view"
          fill
          class="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div
          class="absolute inset-0 bg-black/20 transition-opacity duration-300 group-hover:bg-black/30"
        ></div>
        <div
          class="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black/80 to-transparent text-white"
        >
          <h4 class="font-bold text-lg">Mountain View</h4>
          <p class="text-sm text-gray-200">A breathtaking view of the mountains.</p>
        </div>
      </div>
    </div>
  `,
})
export class AspectRatioExample11 {}
