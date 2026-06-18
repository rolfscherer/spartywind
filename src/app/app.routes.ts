import { Routes } from '@angular/router';
import { authGuard, roleGuard } from './auth/auth.guards';
import { App } from './app';
import { languageGuard } from './guards/language.guard';

export const routes: Routes = [
  {
    path: ':lang',
    canActivate: [languageGuard],
    component: App,
    children: [
      {
        path: 'login',
        loadComponent: () => import('./pages/login/login.component').then((m) => m.LoginComponent),
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'iot-cockpit',
        loadComponent: () =>
          import('./pages/iot-cockpit/iot-cockpit.component').then((m) => m.IotCockpitComponent),
      },
      {
        path: 'home-automation',
        loadComponent: () =>
          import('./pages/home-automation/home-automation.component').then(
            (m) => m.HomeAutomationComponent,
          ),
      },
      {
        path: 'resources-management',
        loadComponent: () =>
          import('./pages/resources-management/resources-management.component').then(
            (m) => m.ResourcesManagementComponent,
          ),
      },
      {
        path: 'task-list',
        loadComponent: () =>
          import('./pages/task-list/task-list.component').then((m) => m.TaskListComponent),
      },
      {
        path: 'spartan-showcase',
        loadComponent: () =>
          import('./pages/spartan-showcase/spartan-showcase.component').then(
            (m) => m.SpartanShowcaseComponent,
          ),
      },
      {
        path: 'profile',
        canActivate: [authGuard, roleGuard('user')],
        loadComponent: () =>
          import('./pages/profile/profile.component').then((m) => m.ProfileComponent),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./pages/settings/settings.component').then((m) => m.SettingsComponent),
      },
      {
        path: 'ui',
        loadChildren: () => import('./pages/ui/ui.routes').then((m) => m.UI_ROUTES),
      },
      {
        path: 'themes',
        loadChildren: () => import('./pages/themes/themes.routes').then((m) => m.THEMES_ROUTES),
      },
      {
        path: 'about',
        loadChildren: () => import('./pages/about/about.routes').then((m) => m.ABOUT_ROUTES),
      },
      {
        path: 'admin',
        loadChildren: () => import('./pages/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
      },
      {
        path: 'legal-notice',
        loadComponent: () =>
          import('./pages/legal-notice/legal-notice.component').then((m) => m.LegalNoticeComponent),
      },
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
      },
      {
        // Unknown paths within a valid language render a real 404 page
        // (HTTP status 404 is set via app.routes.server.ts).
        path: '**',
        loadComponent: () =>
          import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
      },
    ],
  },
  { path: '', redirectTo: 'de', pathMatch: 'full' },
];
