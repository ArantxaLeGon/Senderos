import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Sendero } from '../../modelos/sendero';
import { InsigniaDistancia } from '../insignia-distancia/insignia-distancia';
import { aSlug } from '../../utilidades/slug';

@Component({
  imports: [InsigniaDistancia, RouterLink],
  selector: 'app-tarjeta-sendero',
  styleUrl: './tarjeta-sendero.css',
  templateUrl: './tarjeta-sendero.html',
})
export class TarjetaSendero {
  readonly sendero = input.required<Sendero>();
  readonly esFavorito = input(false);
  readonly favorito = output<string>();

  protected readonly aSlug = aSlug;

  protected alternar(): void{
    this.favorito.emit(this.sendero().id)
  }
}
