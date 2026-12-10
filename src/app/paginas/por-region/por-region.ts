import { Component, computed, inject, input } from '@angular/core';
import { Catalogo } from '../../servicios/catalogo/catalogo';
import { Favoritos } from '../../servicios/favoritos/favoritos';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { aSlug } from '../../utilidades/slug';

@Component({
  imports: [TarjetaSendero],
  selector: 'app-por-region',
  styleUrl: './por-region.css',
  templateUrl: './por-region.html',
})
export class PorRegion {
  // El nombre del input es el mismo del parámetro de la ruta: regiones/:region
  readonly region = input.required<string>();

  private readonly catalogo = inject(Catalogo);
  protected readonly favoritos = inject(Favoritos);

  // «Valle Verde» se compara en formato de URL: valle-verde
  protected readonly visibles = computed(() =>
    this.catalogo.todos().filter((s) => aSlug(s.region) === this.region()),
  );
}
