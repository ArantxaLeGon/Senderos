import { Service, signal } from '@angular/core';

/** Interruptores del club. `beta` empieza apagado: el mapa 3D no está listo para todos. */
@Service()
export class Config {
  private readonly _beta = signal(false);
  readonly beta = this._beta.asReadonly();

  activarBeta(): void {
    this._beta.set(true);
  }

  desactivarBeta(): void {
    this._beta.set(false);
  }
}
