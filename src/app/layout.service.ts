import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LayoutService {
  /**
   * Signal to manage whether the layout width is limited to 1280px (xl) or full width.
   * Default is true (limited).
   */
  isLimitedWidth = signal<boolean>(true);

  toggleWidth(): void {
    this.isLimitedWidth.update((val) => !val);
  }
}
