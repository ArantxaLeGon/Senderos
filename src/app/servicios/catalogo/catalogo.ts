import { computed, Service } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Dificultad, Sendero } from '../../modelos/sendero';

@Service()
export class Catalogo {
  // Un GET a /datos/senderos.json; el resultado vive en signals.
  private readonly recurso = httpResource<Sendero[]>(() => '/datos/senderos.json', {
    defaultValue: [],
  });

  // hasValue() antes de value(): con error, leer value() lanzaría una excepción.
  readonly todos = computed(() => (this.recurso.hasValue() ? this.recurso.value() : []));
  readonly cargando = this.recurso.isLoading;
  readonly error = this.recurso.error;
  readonly total = computed(() => this.todos().length);

  porDificultad(nivel: Dificultad): Sendero[] {
    return this.todos().filter((s) => s.dificultad === nivel);
  }

  buscar(id: string): Sendero | undefined {
    return this.todos().find((s) => s.id === id);
  }
}
