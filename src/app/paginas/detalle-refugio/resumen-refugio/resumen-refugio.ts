import { Component, input } from '@angular/core';
import { Refugio } from '../../../modelos/refugio';

@Component({
  selector: 'app-resumen-refugio',
  templateUrl: './resumen-refugio.html',
})
export class ResumenRefugio {
  readonly refugio = input.required<Refugio>();
}
