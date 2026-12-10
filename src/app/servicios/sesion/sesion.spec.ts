import { TestBed } from '@angular/core/testing';
import { Sesion } from './sesion';

describe('Sesion', () => {
  it('empieza sin sesión, inicia y cierra', () => {
    const sesion = TestBed.inject(Sesion);
    expect(sesion.activa()).toBe(false);
    expect(sesion.nombre()).toBeNull();

    sesion.iniciar('Lucía');
    expect(sesion.activa()).toBe(true);
    expect(sesion.nombre()).toBe('Lucía');

    sesion.cerrar();
    expect(sesion.activa()).toBe(false);
  });
});
