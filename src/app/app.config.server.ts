import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { provideTranslocoLoader } from '@jsverse/transloco';
import { TranslocoServerLoader } from './transloco-loader.server';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    provideTranslocoLoader(TranslocoServerLoader),
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
