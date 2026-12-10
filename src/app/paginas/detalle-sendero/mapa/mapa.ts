import { Component, input } from '@angular/core';
import { Sendero } from '../../../modelos/sendero';

@Component({
  selector: 'app-mapa',
  templateUrl: './mapa.html',
  styleUrl: './mapa.css',
})
// export default: así loadComponent puede devolver import() directo.
export default class Mapa {
  // Llega del resolver del padre (data heredada).
  readonly sendero = input.required<Sendero>();
}
