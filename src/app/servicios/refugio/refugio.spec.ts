import { TestBed } from '@angular/core/testing';
import { Hospedajes } from './refugio';
import { cargarDatos, HTTP_FALSO } from '../../pruebas/ayudas';

describe('Hospedajes', () => {
  let servicio: Hospedajes;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: HTTP_FALSO });
    servicio = TestBed.inject(Hospedajes);
  });

  it('should be created', () => {
    expect(servicio).toBeTruthy();
  });

  it('filtra refugios por servicio', async () => {
    await cargarDatos();
    const conCocina = servicio.porServicios('cocina');
    expect(conCocina.length).toBeGreaterThan(0);
    expect(conCocina.every((r) => r.servicio.includes('cocina'))).toBe(true);
  });

  it('alternarReserva agrega y quita', () => {
    servicio.alternarReserva('x');
    expect(servicio.reservas()).toEqual(['x']);
    servicio.alternarReserva('x');
    expect(servicio.reservas()).toEqual([]);
  });
});
