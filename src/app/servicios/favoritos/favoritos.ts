import { computed, Service, signal } from '@angular/core';

@Service()
export class Favoritos {
  private readonly ids = signal<string[]>([]);
  readonly lista = this.ids.asReadonly();
  readonly total = computed(() => this.ids().length);

  esFavorito(id: string): boolean{
    return this.ids().includes(id);
  }

   alternar(id: string): void{
    this.ids.update((ids)=>
      ids.includes(id) ? 
      ids.filter((x)=> x !== id)
      : [...ids, id],
    );
  }
}

