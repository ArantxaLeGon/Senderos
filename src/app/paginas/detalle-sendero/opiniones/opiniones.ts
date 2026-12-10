import { Component, input, linkedSignal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Opinion, Estrellas } from '../../../modelos/opinion';
import { NuevaOpinion } from '../../../componentes/nueva-opinion/nueva-opinion';

@Component({
  selector: 'app-opiniones',
  imports: [NuevaOpinion],
  templateUrl: './opiniones.html',
  styleUrl: './opiniones.css',
})
export default class Opiniones {
  // id heredado del padre (senderos/:id)
  readonly id = input.required<string>();

  // La URL lee this.id(): si cambia el sendero, el recurso vuelve a pedir.
  protected readonly opiniones = httpResource<Opinion[]>(
    () => `/datos/opiniones/${this.id()}.json`,
    { defaultValue: [] },
  );

  // Las opiniones nuevas son de ESTE sendero: al cambiar el id, se vacían.
  protected readonly nuevas = linkedSignal<string, Opinion[]>({
    source: this.id,
    computation: () => [],
  });

  protected publicar(o: { autor: string; texto: string; estrellas: number }): void {
    this.nuevas.update((lista) => [...lista, { ...o, estrellas: o.estrellas as Estrellas }]);
  }
}
