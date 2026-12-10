export type Dificultad =
    'baja'|'media'|'alta';

export interface Sendero{
    readonly id: string;
    nombre: string;
    region: string;
    distanciaKm: number;
    desnivelM: number;
    dificultad: Dificultad;
    descripcion: string;
    foto?: string;
    tiempoHoras?: number;
}