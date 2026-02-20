import { Routes } from '@angular/router';
export const THEMES_ROUTES: Routes = [
  {
    path: 'color',
    loadComponent: () => import('./color/color.component').then((m) => m.ColorComponent),
  },
];
