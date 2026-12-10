import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Sendero } from '../../../modelos/sendero';
import { Refugios } from '../../../servicios/refugios/refugios';

@Component({
  selector: 'app-resumen',
  imports: [RouterLink],
  templateUrl: './resumen.html',
  styleUrl: './resumen.css',
})
export class Resumen {
  readonly sendero = input.required<Sendero>();

  protected readonly refugios = inject(Refugios);
  protected readonly cercanos = computed(() => this.refugios.porSendero(this.sendero().id));
}
