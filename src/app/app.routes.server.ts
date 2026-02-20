import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Explicitly prerender the language root paths
  {
    path: ':lang',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => [{ lang: 'en' }, { lang: 'de' }],
  },
  // Fallback for everything else: Use Server Side Rendering
  // This avoids the issue of trying to prerender unknown parameters or wildcards
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
