import { Component, Service, signal } from '@angular/core';

@Service()
export class Recientes {
  private readonly ids = signal<string[]>([]);
  readonly lista = this.ids.asReadonly();

  visitar(id: string): void{
    this.ids.update((ids) => 
    [id,...ids.filter((x) => x !== id)].slice(0, 3));
  }
}