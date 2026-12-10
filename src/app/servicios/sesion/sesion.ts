import { computed, Service, signal } from '@angular/core';

@Service()
export class Sesion {
  private readonly usuario = signal<string | null>(null);
  readonly nombre = this.usuario.asReadonly();
  readonly activa = computed(() => this.usuario() !== null);

  iniciar(nombre: string): void {
    this.usuario.set(nombre);
  }

  cerrar(): void {
    this.usuario.set(null);
  }
}
