import { Refugio } from "../modelos/refugio";

export const REFUGIOS: Refugio[] = [
    {
        id: 'refugio-frailejon',
        nombre: 'Refugio El Frailejón',
        capacidad: 12,
        senderoId: 'laguna-condor',
        tieneAgua: true,
        servicio: ['camas', 'cocina', 'baño']
    },
    {
        id: 'refugio-condor',
        nombre: 'Refugio Mirada del Cóndor',
        capacidad: 6,
        senderoId: 'laguna-condor',
        tieneAgua: false,
        servicio: ['camas']
    },
    {
        id: 'refugio-helechos',
        nombre: 'Refugio Los Helechos',
        capacidad: 8,
        senderoId: 'cascada-escondida',
        tieneAgua: true,
        servicio: ['cocina', 'baño']
    },
    {
        id: 'refugio-rafaga',
        nombre: 'Refugio La Ráfaga',
        capacidad: 10,
        senderoId: 'canon-viento',
        tieneAgua: false,
        servicio: ['camas', 'cocina']
    },
    {
        id: 'refugio-atalaya',
        nombre: 'Refugio La Atalaya',
        capacidad: 16,
        senderoId: 'mirador-niebla',
        tieneAgua: true,
        servicio: ['camas', 'cocina', 'baño']
    },
    {
        id: 'refugio-bruma',
        nombre: 'Refugio Bruma Alta',
        capacidad: 4,
        senderoId: 'mirador-niebla',
        tieneAgua: false,
        servicio: ['baño']
    }
];