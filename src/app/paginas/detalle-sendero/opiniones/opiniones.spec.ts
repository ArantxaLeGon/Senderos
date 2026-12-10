import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import Opiniones from './opiniones';
import { OPINIONES } from '../../../datos/opinion';
import { HTTP_FALSO } from '../../../pruebas/ayudas';

const URL = '/datos/opiniones/canon-viento.json';

describe('Opiniones (diferida)', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: HTTP_FALSO }));

  async function crear() {
    const fixture = TestBed.createComponent(Opiniones);
    fixture.componentRef.setInput('id', 'canon-viento');
    TestBed.tick();
    return fixture;
  }

  it('muestra «Cargando opiniones…» mientras espera', async () => {
    const fixture = await crear();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="status"]')?.textContent).toContain(
      'Cargando opiniones',
    );
    TestBed.inject(HttpTestingController).expectOne(URL).flush([]);
  });

  it('pide el archivo del sendero y pinta la lista', async () => {
    const fixture = await crear();
    TestBed.inject(HttpTestingController).expectOne(URL).flush(OPINIONES);
    await TestBed.inject(ApplicationRef).whenStable();
    expect(fixture.nativeElement.textContent).toContain('Caminante 1');
    expect(fixture.nativeElement.textContent).toContain('5★');
  });

  it('si no hay archivo, muestra un texto amable y permite reintentar', async () => {
    const fixture = await crear();
    const backend = TestBed.inject(HttpTestingController);
    backend.expectOne(URL).flush('no existe', { status: 404, statusText: 'Not Found' });
    await TestBed.inject(ApplicationRef).whenStable();
    expect(fixture.nativeElement.textContent).toContain('Aún no hay opiniones de este sendero');

    fixture.nativeElement.querySelector('button').click();
    TestBed.tick();
    backend.expectOne(URL).flush(OPINIONES);
    await TestBed.inject(ApplicationRef).whenStable();
    expect(fixture.nativeElement.textContent).toContain('Caminante 2');
  });

  it('una opinión publicada aparece en «Tus opiniones»', async () => {
    const fixture = await crear();
    TestBed.inject(HttpTestingController).expectOne(URL).flush(OPINIONES);
    await TestBed.inject(ApplicationRef).whenStable();

    fixture.componentInstance['publicar']({ autor: 'Ana', texto: 'Muy buen camino', estrellas: 5 });
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Tus opiniones');
    expect(fixture.nativeElement.textContent).toContain('Ana');
  });
});
