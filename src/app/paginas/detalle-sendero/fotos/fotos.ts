import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-fotos',
  templateUrl: './fotos.html',
  styleUrl: './fotos.css',
})
export default class Fotos {
  readonly id = input.required<string>();

  // Tres marcadores de posición (los archivos viven en public/fotos/).
  protected readonly marcadores = computed(() =>
    [1, 2, 3].map((n) => ({
      src: `fotos/marcador-${n}.svg`,
      alt: `Foto ${n} del sendero ${this.id()} (marcador de posición)`,
    })),
  );
}
