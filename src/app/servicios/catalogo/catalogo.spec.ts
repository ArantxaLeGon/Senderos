import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { Catalogo } from './catalogo';
import { SENDEROS } from '../../datos/senderos';
import { HTTP_FALSO, URL_SENDEROS } from '../../pruebas/ayudas';

describe('Catalogo', () => {
  let catalogo: Catalogo;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: HTTP_FALSO });
    catalogo = TestBed.inject(Catalogo);
    backend = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(catalogo).toBeTruthy();
  });

  it('si el servidor responde, guarda la lista y busca por id y dificultad', async () => {
    TestBed.tick();
    backend.expectOne(URL_SENDEROS).flush(SENDEROS);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(catalogo.cargando()).toBe(false);
    expect(catalogo.total()).toBe(4);
    expect(catalogo.buscar('canon-viento')?.nombre).toBe('Cañon Viento');
    expect(catalogo.buscar('volcan')).toBeUndefined();
    expect(catalogo.porDificultad('media').map((s) => s.id)).toEqual([
      'laguna-condor',
      'mirador-niebla',
    ]);
  });

  it('si el servidor falla, avisa y la lista queda vacía', async () => {
    TestBed.tick();
    backend
      .expectOne(URL_SENDEROS)
      .flush('caído', { status: 500, statusText: 'Server Error' });
    await TestBed.inject(ApplicationRef).whenStable();

    expect(catalogo.error()).toBeTruthy();
    expect(catalogo.total()).toBe(0);
  });
});
