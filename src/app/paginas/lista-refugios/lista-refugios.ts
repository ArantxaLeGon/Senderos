import { Component, computed, inject } from '@angular/core';
import { TarjetaRefugio } from '../../componentes/tarjeta-refugio/tarjeta-refugio';
import { Hospedajes} from '../../servicios/refugio/refugio';
import { Refugios } from '../../servicios/refugios/refugios';
import { Recientes } from '../../servicios/reciente/recientes';

@Component({
  imports: [TarjetaRefugio],
  selector: 'app-lista-refugios',
  styleUrl: './lista-refugios.css',
  templateUrl: './lista-refugios.html',
})
export class ListaRefugios {
  protected readonly datos = inject(Refugios);
  protected readonly refugios = inject(Hospedajes);
  protected readonly recientes = inject(Recientes);

  protected readonly nombresRecientes = computed(() =>
    this.recientes.lista().map((id) => this.datos.buscar(id)?.nombre ?? id),
  );
}
