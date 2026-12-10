import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Sesion } from '../servicios/sesion/sesion';

// Sin sesión → /login?volver=<url a la que iba>. El servidor real siempre debe validar de nuevo.
export const sesionGuard: CanActivateFn = (route, state) => {
  const sesion = inject(Sesion);
  const router = inject(Router);
  if (sesion.activa()) {
    return true;
  }
  return router.createUrlTree(['/login'], { queryParams: { volver: state.url } });
};
