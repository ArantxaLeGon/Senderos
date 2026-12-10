import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { SENDEROS } from '../datos/senderos';
import { REFUGIOS } from '../datos/refugio';
import { OPINIONES } from '../datos/opinion';

/** Un "servidor de mentira": las peticiones no salen a la red, las responde la prueba. */
export const HTTP_FALSO = [provideHttpClient(), provideHttpClientTesting()];

export const URL_SENDEROS = '/datos/senderos.json';
export const URL_REFUGIOS = '/datos/refugios.json';

/** Responde TODAS las peticiones pendientes (senderos, refugios y opiniones) con datos de ficción. */
export function responderDatos(): void {
  const backend = TestBed.inject(HttpTestingController);
  backend.match(URL_SENDEROS).forEach((req) => req.flush(SENDEROS));
  backend.match(URL_REFUGIOS).forEach((req) => req.flush(REFUGIOS));
  backend
    .match((req) => req.url.startsWith('/datos/opiniones/'))
    .forEach((req) => req.flush(OPINIONES));
}

/** Arranca los recursos, responde su petición y espera a que la vista se estabilice. */
export async function cargarDatos(): Promise<void> {
  TestBed.tick();
  responderDatos();
  await TestBed.inject(ApplicationRef).whenStable();
}
