import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Sesion } from '../../servicios/sesion/sesion';
import { Config } from '../../servicios/config/config';

@Component({
  selector: 'app-panel',
  imports: [RouterLink],
  templateUrl: './panel.html',
  styleUrl: './panel.css',
})
export class Panel {
  protected readonly sesion = inject(Sesion);
  protected readonly config = inject(Config);
  private readonly router = inject(Router);

  protected salir(): void {
    this.sesion.cerrar();
    this.router.navigateByUrl('/');
  }
}
