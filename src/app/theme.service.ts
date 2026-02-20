import { Injectable, signal, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme =
  | 'default'
  | 'red'
  | 'rose'
  | 'orange'
  | 'green'
  | 'blue'
  | 'yellow'
  | 'violet'
  | 'sparty'
  | 'plasma';
export type BaseTheme = 'zinc' | 'slate' | 'stone' | 'gray' | 'neutral' | 'sparty' | 'plasma';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly _platformId = inject(PLATFORM_ID);
  readonly isDarkMode = signal<boolean>(false);
  readonly activeTheme = signal<Theme>('default');
  readonly activeBaseTheme = signal<BaseTheme>('zinc');

  constructor() {
    if (isPlatformBrowser(this._platformId)) {
      // Initial dark mode check
      const savedDarkMode = localStorage.getItem('darkMode');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

      if (savedDarkMode === 'dark' || (!savedDarkMode && prefersDark)) {
        this.isDarkMode.set(true);
      }

      // Initial theme check
      const savedTheme = localStorage.getItem('activeTheme') as Theme;
      if (savedTheme) {
        this.setTheme(savedTheme);
      }

      // Initial base theme check
      const savedBaseTheme = localStorage.getItem('activeBaseTheme') as BaseTheme;
      if (savedBaseTheme) {
        this.setBaseTheme(savedBaseTheme);
      }
    }

    // Apply dark mode whenever signal changes
    effect(() => {
      if (isPlatformBrowser(this._platformId)) {
        if (this.isDarkMode()) {
          document.documentElement.classList.add('dark');
          localStorage.setItem('darkMode', 'dark');
        } else {
          document.documentElement.classList.remove('dark');
          localStorage.setItem('darkMode', 'light');
        }
      }
    });
  }

  toggleTheme() {
    this.isDarkMode.update((v) => !v);
  }

  setTheme(theme: Theme) {
    if (isPlatformBrowser(this._platformId)) {
      const oldTheme = this.activeTheme();
      if (oldTheme !== 'default') {
        document.body.classList.remove(`theme-${oldTheme}`);
      }

      if (theme !== 'default') {
        document.body.classList.add(`theme-${theme}`);
      }
      localStorage.setItem('activeTheme', theme);
    }

    this.activeTheme.set(theme);
  }

  setBaseTheme(baseTheme: BaseTheme) {
    if (isPlatformBrowser(this._platformId)) {
      const oldBaseTheme = this.activeBaseTheme();
      if (oldBaseTheme !== 'zinc') {
        document.body.classList.remove(`base-${oldBaseTheme}`);
      }

      if (baseTheme !== 'zinc') {
        document.body.classList.add(`base-${baseTheme}`);
      }
      localStorage.setItem('activeBaseTheme', baseTheme);
    }

    this.activeBaseTheme.set(baseTheme);
  }
}
