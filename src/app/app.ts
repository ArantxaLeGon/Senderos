import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLinkActive, RouterLink } from '@angular/router';
import { Favoritos } from './servicios/favoritos/favoritos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly titulo = signal('Senderos');
  protected readonly favoritos = inject(Favoritos);

  club = signal('Club de Montaña Cumbre');
  anio = signal(2026);
}
