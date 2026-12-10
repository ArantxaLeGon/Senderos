import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Refugio } from '../../../modelos/refugio';
import { Catalogo } from '../../../servicios/catalogo/catalogo';

@Component({
  selector: 'app-sendero-cercano',
  imports: [RouterLink],
  templateUrl: './sendero-cercano.html',
})
// Pestaña diferida: solo se descarga si alguien abre «Sendero».
export default class SenderoCercano {
  readonly refugio = input.required<Refugio>();

  protected readonly catalogo = inject(Catalogo);
  protected readonly sendero = computed(() => this.catalogo.buscar(this.refugio().senderoId));
}
