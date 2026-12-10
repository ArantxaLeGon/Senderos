import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { ListaSenderos } from './paginas/lista-senderos/lista-senderos';
import { MisFavoritos } from './paginas/mis-favoritos/mis-favoritos';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';
import { Acerca } from './paginas/acerca/acerca';
import { GuiaSeguridad } from './paginas/guia-seguridad/guia-seguridad';
import { DetalleSendero } from './paginas/detalle-sendero/detalle-sendero';
import { Resumen } from './paginas/detalle-sendero/resumen/resumen';
import { ListaRefugios } from './paginas/lista-refugios/lista-refugios';
import { DetalleRefugio } from './paginas/detalle-refugio/detalle-refugio';
import { ResumenRefugio } from './paginas/detalle-refugio/resumen-refugio/resumen-refugio';
import { PorRegion } from './paginas/por-region/por-region';
import { Login } from './paginas/login/login';
import { Mapa3d } from './paginas/mapa-3d/mapa-3d';
import { senderoResolver } from './resolvers/sendero-resolver';
import { refugioResolver } from './resolvers/refugio-resolver';
import { sesionGuard } from './guardas/sesion-guard';
import { favoritosGuard } from './guardas/favoritos-guard';
import { betaGuard } from './guardas/beta-guard';
import { cambiosGuard } from './guardas/cambios-guard';

// El orden importa: gana la primera ruta que coincide.
// Lo específico va arriba y el comodín ** va SIEMPRE al final.
export const routes: Routes = [
    {path: '', component: Inicio, title:'Senderos · Inicio'},
    {path:'senderos', component: ListaSenderos, title:'Todos los senderos'},

    // Detalle con parámetro, datos resueltos y pestañas hijas
    {
        path: 'senderos/:id',
        component: DetalleSendero,
        title: 'Detalle del sendero',
        resolve: { sendero: senderoResolver },
        children: [
            { path: '', redirectTo: 'resumen', pathMatch: 'full' },
            { path: 'resumen', component: Resumen, title: 'Resumen del sendero' },
            {
                path: 'opiniones',
                loadComponent: () => import('./paginas/detalle-sendero/opiniones/opiniones'),
                title: 'Opiniones del sendero',
            },
            {
                path: 'mapa',
                loadComponent: () => import('./paginas/detalle-sendero/mapa/mapa'),
                title: 'Mapa del sendero',
            },
            {
                path: 'fotos',
                loadComponent: () => import('./paginas/detalle-sendero/fotos/fotos'),
                title: 'Fotos del sendero',
            },
            {
                path: 'planear',
                loadComponent: () =>
                    import('./paginas/detalle-sendero/planear/planear').then((m) => m.Planear),
                canDeactivate: [cambiosGuard],
                title: 'Planear salida',
            },
        ],
    },
    {path: 'regiones/:region', component: PorRegion, title: 'Senderos por región' },

    {path: 'refugios', component: ListaRefugios, title: 'Todos los refugios'},
    {
        path: 'refugios/:id',
        component: DetalleRefugio,
        title: 'Detalle del refugio',
        resolve: { refugio: refugioResolver },
        children: [
            { path: '', redirectTo: 'resumen', pathMatch: 'full' },
            { path: 'resumen', component: ResumenRefugio, title: 'Resumen del refugio' },
            {
                path: 'sendero',
                loadComponent: () => import('./paginas/detalle-refugio/sendero-cercano/sendero-cercano'),
                title: 'Sendero del refugio',
            },
        ],
    },

    {path:'favoritos', component: MisFavoritos, title:'Mis favoritos', canActivate: [favoritosGuard]},
    {path:'acerca',component: Acerca, title: 'Acerca del Club'},
    {path: 'guia', component: GuiaSeguridad,title: 'Guía de seguridad'},
    {
        path: 'contacto',
        loadComponent: () => import('./paginas/contacto/contacto').then((m) => m.Contacto),
        canDeactivate: [cambiosGuard],
        title: 'Contacto',
    },

    // Acceso y zona protegida
    {path: 'login', component: Login, title: 'Acceso para guías'},
    {
        path: 'admin',
        canActivate: [sesionGuard],
        loadChildren: () => import('./admin/admin.routes'),
    },

    // Función beta: sin beta, canMatch devuelve false y esta ruta "no existe" → cae en **
    {path: 'mapa-3d', component: Mapa3d, canMatch: [betaGuard], title: 'Mapa 3D (beta)'},

    // Redirecciones
    {path:'inicio',redirectTo: '',pathMatch:'full'},
    {path: 'ayuda', redirectTo: 'guia', pathMatch: 'full'},
    {path: 'club', redirectTo: 'acerca', pathMatch: 'full'},

    // El comodín, siempre al final
    {path:'**', component: NoEncontrada, title:'Página no encontrada'},
];
