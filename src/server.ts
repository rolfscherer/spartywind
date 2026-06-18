import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express, { NextFunction, Request, Response } from 'express';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: 'index.csr.html',
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

/**
 * Zentrale Fehlerbehandlung fuer SSR.
 *
 * Faengt Render-/Upstream-Fehler ab, loggt sie strukturiert (statt einen
 * unbehandelten Promise-Reject die Node-App abstuerzen zu lassen -> 502)
 * und liefert eine saubere HTTP 500-Antwort mit `X-Robots-Tag: noindex`,
 * damit Google die Fehlerseite nicht indexiert.
 */
app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
  const message = err instanceof Error ? err.stack || err.message : String(err);
  console.error(`[SSR][500] ${req.method} ${req.originalUrl} -> ${message}`);

  if (res.headersSent) {
    return;
  }

  res.status(500);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex');
  res.setHeader('Cache-Control', 'no-store');
  res.end(
    '<!DOCTYPE html><html lang="de"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<meta name="robots" content="noindex, nofollow">' +
      '<title>500 – Serverfehler | Spartywind</title></head>' +
      '<body style="font-family:system-ui,sans-serif;text-align:center;padding:4rem 1rem">' +
      '<h1>500 – Serverfehler</h1>' +
      '<p>Es ist ein unerwarteter Fehler aufgetreten. Bitte versuchen Sie es später erneut.</p>' +
      '<p><a href="/de/">Zur Startseite</a></p>' +
      '</body></html>',
  );
});

/**
 * Letzte Sicherung: unbehandelte Fehler loggen, statt den Prozess zu beenden.
 */
process.on('unhandledRejection', (reason) => {
  console.error('[SSR][unhandledRejection]', reason);
});
process.on('uncaughtException', (error) => {
  console.error('[SSR][uncaughtException]', error);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
