import { Routes } from '@angular/router';
import { AngularComponent } from './angular/angular.component';
import { AngularSsrComponent } from './angular-ssr/angular-ssr.component';
import { TailwindComponent } from './tailwind/tailwind.component';
import { SpartanNgComponent } from './spartan-ng/spartan-ng.component';
import { FurtherToolsComponent } from './weitere-tools/further-tools.component';

export const ABOUT_ROUTES: Routes = [
  {
    path: 'getting-started',
    loadComponent: () =>
      import('./getting-started/getting-started.component').then((m) => m.GettingStartedComponent),
  },
  { path: 'angular', component: AngularComponent },
  { path: 'angular-ssr', component: AngularSsrComponent },
  { path: 'tailwind', component: TailwindComponent },
  { path: 'spartan-ng', component: SpartanNgComponent },
  { path: 'further-tools', component: FurtherToolsComponent },
];
