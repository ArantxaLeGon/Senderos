import { computed, Service } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Refugio, Servicio } from '../../modelos/refugio';

@Service()
export class Refugios {
  private readonly recurso = httpResource<Refugio[]>(() => '/datos/refugios.json', {
    defaultValue: [],
  });

  readonly todos = computed(() => (this.recurso.hasValue() ? this.recurso.value() : []));
  readonly cargando = this.recurso.isLoading;
  readonly error = this.recurso.error;
  readonly total = computed(() => this.todos().length);

  porSendero(id: string): Refugio[] {
    return this.todos().filter((r) => r.senderoId === id);
  }

  porServicios(servicio: Servicio): Refugio[] {
    return this.todos().filter((r) => r.servicio.includes(servicio));
  }

  buscar(id: string): Refugio | undefined {
    return this.todos().find((r) => r.id === id);
  }

  reintentar(): void {
    this.recurso.reload();
  }
}
