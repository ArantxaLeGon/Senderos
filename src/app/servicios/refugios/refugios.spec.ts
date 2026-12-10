import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { Refugios } from './refugios';
import { REFUGIOS } from '../../datos/refugio';
import { HTTP_FALSO, URL_REFUGIOS } from '../../pruebas/ayudas';

describe('Refugios', () => {
  let servicio: Refugios;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: HTTP_FALSO });
    servicio = TestBed.inject(Refugios);
    backend = TestBed.inject(HttpTestingController);
  });

  it('responde la lista y filtra por sendero y por servicio', async () => {
    TestBed.tick();
    backend.expectOne(URL_REFUGIOS).flush(REFUGIOS);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(servicio.total()).toBe(6);
    expect(servicio.porSendero('laguna-condor').map((r) => r.id)).toEqual([
      'refugio-frailejon',
      'refugio-condor',
    ]);
    expect(servicio.porServicios('cocina').every((r) => r.servicio.includes('cocina'))).toBe(true);
    expect(servicio.buscar('refugio-bruma')?.capacidad).toBe(4);
  });

  it('con error 500 avisa, no se rompe y la lista queda vacía', async () => {
    TestBed.tick();
    backend.expectOne(URL_REFUGIOS).flush('caído', { status: 500, statusText: 'Server Error' });
    await TestBed.inject(ApplicationRef).whenStable();

    expect(servicio.error()).toBeTruthy();
    expect(servicio.todos()).toEqual([]);
    expect(servicio.porSendero('laguna-condor')).toEqual([]);
  });

  it('reintentar vuelve a pedir los datos', async () => {
    TestBed.tick();
    backend.expectOne(URL_REFUGIOS).flush('caído', { status: 500, statusText: 'Server Error' });
    await TestBed.inject(ApplicationRef).whenStable();

    servicio.reintentar();
    TestBed.tick();
    backend.expectOne(URL_REFUGIOS).flush(REFUGIOS);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(servicio.error()).toBeFalsy();
    expect(servicio.total()).toBe(6);
  });
});
