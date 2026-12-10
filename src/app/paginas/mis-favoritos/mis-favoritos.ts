import { FactoryTarget } from '@angular/compiler';
import { Component, inject } from '@angular/core';
import { Favoritos } from '../../servicios/favoritos/favoritos';
import { Catalogo } from '../../servicios/catalogo/catalogo';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';

@Component({
  imports: [TarjetaSendero],
  selector: 'app-mis-favoritos',
  styleUrl: './mis-favoritos.css',
  templateUrl: './mis-favoritos.html',
})
export class MisFavoritos {
  protected readonly favoritos = inject(Favoritos)
  protected readonly catalogo = inject(Catalogo)
} 
