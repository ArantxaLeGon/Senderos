import { Service, signal } from '@angular/core';
import { Salida } from '../../modelos/salida';

@Service()
export class Salidas {
  private readonly items = signal<Salida[]>([]);
  readonly lista = this.items.asReadonly();

  agendar(salida: Salida): void {
    this.items.update((lista) => [...lista, salida]);
  }
}
