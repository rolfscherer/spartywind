import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Root redirect (handled client/server side to the default language)
  { path: '', renderMode: RenderMode.Server },

  // Explicitly prerender the language root paths (/de, /en)
  {
    path: ':lang',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => [{ lang: 'en' }, { lang: 'de' }],
  },

  // Known, valid application routes -> Server Side Rendering (HTTP 200)
  { path: ':lang/login', renderMode: RenderMode.Server },
  { path: ':lang/dashboard', renderMode: RenderMode.Server },
  { path: ':lang/iot-cockpit', renderMode: RenderMode.Server },
  { path: ':lang/home-automation', renderMode: RenderMode.Server },
  { path: ':lang/resources-management', renderMode: RenderMode.Server },
  { path: ':lang/task-list', renderMode: RenderMode.Server },
  { path: ':lang/spartan-showcase', renderMode: RenderMode.Server },
  { path: ':lang/profile', renderMode: RenderMode.Server },
  { path: ':lang/settings', renderMode: RenderMode.Server },
  { path: ':lang/legal-notice', renderMode: RenderMode.Server },
  { path: ':lang/ui/**', renderMode: RenderMode.Server },
  { path: ':lang/themes/**', renderMode: RenderMode.Server },
  { path: ':lang/about/**', renderMode: RenderMode.Server },
  { path: ':lang/admin/**', renderMode: RenderMode.Server },

  // Everything else is an unknown URL: render the 404 page AND return a
  // real HTTP 404 status (prevents Soft-404 / "Crawled - currently not indexed").
  {
    path: '**',
    renderMode: RenderMode.Server,
    status: 404,
    headers: {
      'X-Robots-Tag': 'noindex',
    },
  },
];
