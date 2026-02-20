import { Component } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';

@Component({
  selector: 'app-card-example-gallery',
  standalone: true,
  imports: [HlmCardImports],
  template: `
    <div class="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
      <!-- Image Card 1 -->
      <div
        hlmCard
        class="group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <img
          src="https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=800&q=80"
          alt="Forest path"
          class="h-48 w-full object-cover"
        />
        <div hlmCardHeader>
          <h3 hlmCardTitle>Forest Path</h3>
          <p hlmCardDescription>A journey through the woods.</p>
        </div>
        <div hlmCardContent>
          <p>Explore the serene beauty of nature and find your inner peace.</p>
        </div>
      </div>
      <!-- Image Card 2 -->
      <div
        hlmCard
        class="group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <img
          src="https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80"
          alt="Misty forest"
          class="h-48 w-full object-cover"
        />
        <div hlmCardHeader>
          <h3 hlmCardTitle>Misty Forest</h3>
          <p hlmCardDescription>Lost in the morning fog.</p>
        </div>
        <div hlmCardContent>
          <p>The quiet mystery of a misty forest is a sight to behold.</p>
        </div>
      </div>
    </div>
  `,
})
export class CardExampleGallery {}
