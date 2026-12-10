import { Component, computed, inject, input } from '@angular/core';
import { Catalogo } from '../../servicios/catalogo/catalogo';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { Dificultad } from '../../modelos/sendero';
import { Favoritos } from '../../servicios/favoritos/favoritos';
import { RouterLink } from '@angular/router';

@Component({
  imports: [TarjetaSendero, RouterLink],
  selector: 'app-lista-senderos',
  styleUrl: './lista-senderos.css',
  templateUrl: './lista-senderos.html',
})
export class ListaSenderos {
  protected readonly favoritos = inject(Favoritos);

  // Los tres llegan desde la URL: /senderos?dificultad=alta&orden=distancia&aviso=…
  readonly dificultad = input<Dificultad>();
  readonly orden = input<'nombre' | 'distancia'>();
  readonly aviso = input<string>();

  protected readonly catalogo = inject(Catalogo);
  protected readonly niveles :Dificultad[]= ['baja','media','alta'];
  protected readonly visibles = computed(() => {
    const nivel =  this.dificultad();
    const base = nivel ? this.catalogo.porDificultad(nivel) : this.catalogo.todos();
    // Se copia antes de ordenar: sort() muta el arreglo y el catálogo no debe cambiar.
    const lista = [...base];
    if (this.orden() === 'distancia') {
      return lista.sort((a, b) => a.distanciaKm - b.distanciaKm);
    }
    if (this.orden() === 'nombre') {
      return lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    }
    return lista;
  });
  
}
