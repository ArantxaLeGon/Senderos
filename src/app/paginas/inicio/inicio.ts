import { Component, computed, inject, signal } from '@angular/core';
import { Mochila } from '../../servicios/mochila/mochila';
import { Favoritos } from '../../servicios/favoritos/favoritos';
import { Catalogo } from '../../servicios/catalogo/catalogo';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';

@Component({
  imports: [TarjetaSendero],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly titulo = signal('Senderos');
  protected readonly mochila = inject(Mochila);
  protected readonly favoritos = inject(Favoritos);
  protected readonly catalogo = inject(Catalogo);
  protected readonly destacados = computed(() => this.catalogo.todos().slice(0, 2));
}
