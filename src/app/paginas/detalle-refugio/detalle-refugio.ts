import { Component, effect, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Refugio } from '../../modelos/refugio';
import { Recientes } from '../../servicios/reciente/recientes';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-detalle-refugio',
  styleUrl: './detalle-refugio.css',
  templateUrl: './detalle-refugio.html',
})
export class DetalleRefugio {
  // Lo entrega refugioResolver: la página nunca se pinta sin datos.
  readonly refugio = input.required<Refugio>();

  private readonly recientes = inject(Recientes);

  constructor() {
    // Cada refugio que se abre queda en «recientes».
    effect(() => this.recientes.visitar(this.refugio().id));
  }
}
