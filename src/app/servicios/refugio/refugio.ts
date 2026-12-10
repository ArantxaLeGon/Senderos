import { inject, Service, signal } from '@angular/core';
import { Refugio, Servicio } from '../../modelos/refugio';
import { Refugios } from '../refugios/refugios';

@Service()
export class Hospedajes {
    private readonly refugios = inject(Refugios);

    readonly todos = this.refugios.todos;
    readonly reservas = signal<string[]>([]);

    alternarReserva(id: string): void{
        this.reservas.update((ids)=>
        ids.includes(id) ? ids.filter((x)=> x!== id) : [...ids, id],
        );
    }

    porServicios(servicios : Servicio): Refugio[]{
        return this.refugios.porServicios(servicios);
    }

    buscar(id: string): Refugio | undefined {
        return this.refugios.buscar(id);
    }
}
