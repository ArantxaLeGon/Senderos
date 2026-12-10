import { CanDeactivateFn } from '@angular/router';

/** Cualquier componente que quiera proteger sus cambios sin guardar implementa esto. */
export interface ConCambios {
  tieneCambios(): boolean;
}

export const cambiosGuard: CanDeactivateFn<ConCambios> = (componente) => {
  return componente.tieneCambios()
    ? confirm('Tienes cambios sin guardar. ¿Seguro que quieres salir?')
    : true;
};
