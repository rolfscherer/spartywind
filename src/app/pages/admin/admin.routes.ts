import { Routes } from '@angular/router';
export const ADMIN_ROUTES: Routes = [
  {
    path: 'user-management',
    loadComponent: () =>
      import('./user-management/user-management.component').then((m) => m.UserManagementComponent),
  },
  {
    path: 'server-info',
    loadComponent: () =>
      import('./server-info/server-info.component').then((m) => m.ServerInfoComponent),
  },
  {
    path: 'filesystem',
    loadComponent: () =>
      import('./filesystem/filesystem.component').then((m) => m.FilesystemComponent),
  },
];
