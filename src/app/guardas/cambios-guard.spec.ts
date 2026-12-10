import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { cambiosGuard, ConCambios } from './cambios-guard';

describe('cambiosGuard (genérico)', () => {
  const ruta = {} as ActivatedRouteSnapshot;
  const estado = {} as RouterStateSnapshot;

  const ejecutar = (componente: ConCambios) =>
    TestBed.runInInjectionContext(() => cambiosGuard(componente, ruta, estado, estado));

  afterEach(() => vi.restoreAllMocks());

  it('deja salir sin preguntar si no hay cambios', () => {
    const confirmar = vi.spyOn(window, 'confirm');
    expect(ejecutar({ tieneCambios: () => false })).toBe(true);
    expect(confirmar).not.toHaveBeenCalled();
  });

  it('con cambios pregunta y respeta un «Cancelar»', () => {
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false);
    expect(ejecutar({ tieneCambios: () => true })).toBe(false);
    expect(confirmar).toHaveBeenCalledOnce();
  });

  it('con cambios pregunta y respeta un «Aceptar»', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    expect(ejecutar({ tieneCambios: () => true })).toBe(true);
  });
});
