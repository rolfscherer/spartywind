import { Injectable } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

@Injectable({ providedIn: 'root' })
export class TranslocoServerLoader implements TranslocoLoader {
  getTranslation(lang: string) {
    return new Promise<Translation>((resolve, reject) => {
      try {
        // Adjust the path to where your assets are located in the dist folder or src
        // During development/build, src/assets is usually the source.
        // For SSR build, we might need to look at the dist folder or src depending on setup.
        // Let's try reading from src/assets first as it's available during build.
        const path = join(process.cwd(), 'src/assets/i18n', `${lang}.json`);
        const data = JSON.parse(readFileSync(path, 'utf8'));
        resolve(data);
      } catch (err) {
        console.error(`Error reading translation file for ${lang}:`, err);
        reject(err);
      }
    });
  }
}
