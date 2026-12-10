export type Servicio= 'camas'|'cocina'|'baño';
export interface Refugio{
    readonly id:string,
    nombre:string,
    capacidad: number,
    senderoId: string,
    tieneAgua:boolean,
    servicio:Servicio[]
}