import { Injectable } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

@Injectable({ providedIn: 'root' })
export class TranslocoServerLoader implements TranslocoLoader {
  /**
   * Laedt die Uebersetzungen SYNCHRON (readFileSync), damit Title/Description/
   * Meta bereits im serverseitig gerenderten HTML (View-Source) stehen und
   * nicht erst nach der Hydration injiziert werden.
   *
   * Mehrere Kandidatenpfade werden geprueft, da in Produktion nur der
   * `browser`-Build deployed wird (kein `src/`):
   *   1) <server-bundle>/../browser/assets/i18n  (Produktion: server.mjs + browser/)
   *   2) <cwd>/dist/spartywind/browser/assets/i18n (lokaler Build-Start)
   *   3) <cwd>/src/assets/i18n                     (Dev/Build-Zeit)
   *   4) <cwd>/public/assets/i18n                  (Fallback)
   */
  getTranslation(lang: string) {
    return new Promise<Translation>((resolve, reject) => {
      const fileName = `${lang}.json`;
      let serverDir = '';
      try {
        serverDir = dirname(fileURLToPath(import.meta.url));
      } catch {
        // import.meta.url nicht verfuegbar -> nur cwd-basierte Pfade nutzen
      }

      const candidates = [
        serverDir ? join(serverDir, '../browser/assets/i18n', fileName) : '',
        join(process.cwd(), 'dist/spartywind/browser/assets/i18n', fileName),
        join(process.cwd(), 'src/assets/i18n', fileName),
        join(process.cwd(), 'public/assets/i18n', fileName),
      ].filter((p) => p.length > 0);

      const path = candidates.find((p) => existsSync(p));
      if (!path) {
        const err = new Error(
          `Translation file "${fileName}" not found in: ${candidates.join(', ')}`,
        );
        console.error(err.message);
        reject(err);
        return;
      }

      try {
        const data = JSON.parse(readFileSync(path, 'utf8'));
        resolve(data);
      } catch (err) {
        console.error(`Error reading translation file for ${lang}:`, err);
        reject(err);
      }
    });
  }
}
