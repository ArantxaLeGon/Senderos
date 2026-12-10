import { computed, Service, signal } from '@angular/core';

interface Item {
  nombre: string;
  listo: boolean;
}

@Service()
export class Mochila {
    private readonly items = signal<Item[]>([]);
    readonly lista = this.items.asReadonly();
    readonly faltan = computed(()=>this.items().filter((i)=>!i.listo).length);

    agregar(nombre : string): void{
        this.items.update((items) => [...items, {nombre, listo: false}])
    }

    marcar(nombre:string): void{
        this.items.update((items)=>
            items.map((i)=>(i.nombre === nombre ? {...i, listo:true} : i)),
        );
    }
}
