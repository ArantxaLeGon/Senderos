import { Component, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Sendero } from '../../modelos/sendero';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-detalle-sendero',
  styleUrl: './detalle-sendero.css',
  templateUrl: './detalle-sendero.html',
})
export class DetalleSendero {
  // Ya no busca en el catálogo: el resolver (senderoResolver) entrega el sendero listo.
  readonly sendero = input.required<Sendero>();

  private readonly router = inject(Router);

  protected volver(): void{
    const dificultad = this.sendero().dificultad;
    this.router.navigate(['/senderos'], { queryParams: {dificultad}})
  }

  protected volverALista(): void {
    this.router.navigate(['/senderos'], { queryParams: { orden: 'distancia' } });
  }
}
