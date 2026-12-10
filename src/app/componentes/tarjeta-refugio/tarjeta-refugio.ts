import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Refugio } from '../../modelos/refugio';

@Component({
  imports: [RouterLink],
  selector: 'app-tarjeta-refugio',
  styleUrl: './tarjeta-refugio.css',
  templateUrl: './tarjeta-refugio.html',
})
export class TarjetaRefugio {
  readonly refugio = input.required<Refugio>();
  readonly reservar = output<string>();
  reservado = input(false);
}
