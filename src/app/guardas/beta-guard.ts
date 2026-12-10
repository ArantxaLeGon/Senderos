import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { Config } from '../servicios/config/config';

// canMatch: si devuelve false, la ruta ni siquiera "existe" para el router
// y sigue probando las demás (al final cae en el comodín **).
export const betaGuard: CanMatchFn = () => inject(Config).beta();
