import { Sendero } from "../modelos/sendero";

export const SENDEROS: Sendero[]= [
    {
    id: 'laguna-condor',
    nombre:'Laguna del Cóndor',
    region:'Páramo alto',
    distanciaKm:8.5,
    desnivelM:420,
    dificultad:'media',
    descripcion:'Sube entre frailojones hasta una laguna de aguas oscuras'
    },{
    id: 'cascada-escondida',
    nombre:'Cascada Escondida',
    region:'Valle Verde',
    distanciaKm:4.2,
    desnivelM:150,
    dificultad:'baja',
    descripcion:'Baja por un valle verde hasta una cascada oculta entre helechos'
    },{
    id: 'canon-viento',
    nombre:'Cañon Viento',
    region:'Sierra Roja',
    distanciaKm:14,
    desnivelM:980,
    dificultad:'alta',
    descripcion:'Recorre un cañón de roca batido por el viento hasta un filo expuesto'
    },{
    id: 'mirador-niebla',
    nombre:'Mirador de Niebla',
    region:'Valle Verde',
    distanciaKm:6,
    desnivelM:310,
    dificultad:'media',
    descripcion:'Camina entre bruma hasta un mirador sobre el valle'
    }
]