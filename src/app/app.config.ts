import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    // withComponentInputBinding: el :id, la consulta y los datos resueltos llegan como inputs
    // (las pestañas hijas también reciben los del detalle).
    provideRouter(routes, withComponentInputBinding()),
  ],
};
