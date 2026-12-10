import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-insignia-distancia',
  styleUrl: './insignia-distancia.css',
  templateUrl: './insignia-distancia.html',
})
export class InsigniaDistancia {
  readonly km = input.required<number>();
}
