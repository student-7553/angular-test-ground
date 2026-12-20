import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners, provideEnvironmentInitializer } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { BooleanService } from './boolean.service';
import { StringService } from './string.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideEnvironmentInitializer(() => {
      // inject(BooleanService);
    }),
    provideAppInitializer(() => {
      // const stringService = inject(StringService);
      // return stringService.getPromiseData();
    }),
  ]
};
