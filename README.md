# Senderos

Aplicación web de un club de montaña para explorar senderos y refugios, hecha con **Angular 22** como proyecto de la guía *Rutas en Angular 22*.

**Autora:** Arantxa · Programa ADSO · SENA · ficha 3409872

## Qué hace

- Lista de senderos con filtro por dificultad y orden por distancia o por nombre. Ambos quedan guardados en la URL, así que cualquier enlace abre la lista ya filtrada.
- Detalle de cada sendero con pestañas: resumen con refugios cercanos, opiniones (con formulario), mapa, fotos y planear salida.
- Senderos por región, favoritos con aviso cuando no hay ninguno y una mochila de objetos.
- Refugios con detalle y una pestaña diferida con su sendero asociado.
- Formulario de contacto y formulario para planear una salida, con aviso si se sale con cambios sin guardar.
- Zona de guías protegida con inicio de sesión que devuelve a la página a la que se iba.
- Mapa 3D en beta, oculto para el público (aparece como página no encontrada).
- Página 404 propia que muestra la dirección escrita.

## Tecnologías

- Angular 22 (componentes standalone, signals, control flow `@if` / `@for`)
- Enrutamiento: rutas hijas, carga diferida, guards, resolvers y parámetros como inputs
- Signal Forms (`@angular/forms/signals`)
- `httpResource` para cargar datos desde archivos JSON
- Vitest para las pruebas

## Cómo ejecutarlo

Requiere Node.js 22 o superior.

```bash
npm install
ng serve
```

Abre http://localhost:4200

## Pruebas

```bash
ng test --watch=false
```

Hay 120 pruebas: rutas con navegación real, guards, resolvers, formularios y servicios (con un servidor HTTP falso, incluido el caso de error 500).

## Compilar para publicar

```bash
ng build
```

La salida queda en `dist/arena-u/browser`. Como es una aplicación de una sola página, el servidor debe devolver `index.html` para cualquier ruta. Para probarlo en local:

```bash
npx serve -s dist/arena-u/browser
```

## Rutas

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/senderos` | Lista (`?dificultad=`, `?orden=`) |
| `/senderos/:id` | Detalle con pestañas `resumen`, `opiniones`, `mapa`, `fotos`, `planear` |
| `/regiones/:region` | Senderos de una región |
| `/refugios` | Lista de refugios |
| `/refugios/:id` | Detalle con pestañas `resumen` y `sendero` |
| `/favoritos` | Favoritos (si no hay, redirige a la lista con aviso) |
| `/guia` | Guía de seguridad |
| `/acerca` | Acerca del club |
| `/contacto` | Formulario de contacto |
| `/login` | Acceso para guías |
| `/admin` | Panel de guías (requiere sesión) |
| `/mapa-3d` | Mapa 3D (solo con la función beta activa) |
| `**` | Página no encontrada |

## Estructura

```
src/app/
  admin/         zona de guías (carga diferida)
  componentes/   tarjetas, insignia de distancia, formulario de opinión
  datos/         datos de ejemplo usados en las pruebas
  guardas/       sesión, favoritos, beta y cambios sin guardar
  modelos/       tipos: Sendero, Refugio, Opinion, Salida
  paginas/       una carpeta por página
  pruebas/       ayudas compartidas para las pruebas
  resolvers/     cargan el sendero o refugio antes de pintar la página
  servicios/     catálogo, refugios, favoritos, mochila, sesión, config, salidas
  utilidades/    funciones pequeñas (slug de regiones)
public/
  datos/         senderos.json, refugios.json y opiniones por sendero
  fotos/         imágenes de marcador de posición
docs/            bitácora del taller y capturas
```
