import { TestBed } from '@angular/core/testing';
import { Mochila } from './mochila';

describe('Mochila', () => {
  let servicio: Mochila;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    servicio = TestBed.inject(Mochila);
  });

  it('agregar sube la lista', () => {
    servicio.agregar('Agua');
    expect(servicio.lista().length).toBe(1);
    expect(servicio.faltan()).toBe(1);
  });

  it('marcar baja faltan', () => {
    servicio.agregar('Agua');
    servicio.agregar('Linterna');
    servicio.marcar('Agua');
    expect(servicio.faltan()).toBe(1);
  });
});
