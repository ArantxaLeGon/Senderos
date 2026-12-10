<div align="center">
 
# 🏔️ Bitácora · Senderos
 
### Rutas en Angular 22 · Niveles 1 a 11
 
![Angular 22](https://img.shields.io/badge/Angular-22-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vitest 120 en verde](https://img.shields.io/badge/Vitest-120_en_verde-2EA44F?style=for-the-badge&logo=vitest&logoColor=white)
![Paquete inicial 86,43 kB](https://img.shields.io/badge/Paquete_inicial-86,43_kB-8A2BE2?style=for-the-badge)
 
**👩‍💻 Arantxa Leal** · Programa ADSO · SENA · Ficha 3409872
 
</div>
 
---
 
## 🗂️ Contenido
 
| | Sección |
|:-:|---|
| 📝 | [Respuestas de la guía, nivel por nivel](#s1) |
| 🧠 | [Cierres: mapa conceptual, 60 segundos y reflexión](#s2) |
 
---
 
<a id="s1"></a>
 
## 📝 1. Respuestas de la guía, nivel por nivel
  
<details>
<summary><h3>🔵 N01 · Crear el proyecto</h3></summary>
 
#### ❓ Pregunta de control (S04).
 
La página queda en blanco y la consola avisa que ningún elemento coincide con `app-senderos`: `index.html` sigue pidiendo `<app-root>`.
 
#### 📊 Datos (S06).
 
(1) Angular 20 dejó de tener soporte el 2026-11-28. (2) Detecta errores de tipos antes de ejecutar y el editor ayuda a escribir. (3) Los fallos de seguridad que se descubran ya no se corrigen. (4) Anotando el «Initial total» de `ng build` y comparándolo después de agregar rutas.
 
#### 🤝 Práctica guiada (S05).
 
 
1. Cambiar el subtítulo no rompe ninguna prueba si ninguna revisa ese texto (la prueba generada mira el `h1`).
2. Con `<h2>`, `querySelector('h1')` no encuentra nada: Vitest muestra que esperaba «Senderos» y recibió `undefined`. Se arregla buscando `'h2'` en la prueba o volviendo al `<h1>`.
 
#### 🛠️ Hazlo tú (S07).
 
Prueba nueva:
```ts
it('debe mostrar el nombre del club en el footer', async () => {
  const fixture = TestBed.createComponent(App);
  await fixture.whenStable();
  const footer = fixture.nativeElement.querySelector('footer');
  expect(footer).toBeTruthy();
  expect(footer.textContent).toContain('Club de Montaña Cumbre');
  expect(footer.textContent).toContain('2026');
});
```
(El `TestBed` necesita los mismos `providers` que las otras pruebas de `App`.)
 
#### 🏆 Evaluación (S08).
 
 
1. **b** (`ng new`).
2. **Falso.** El router viene en el proyecto de la CLI; solo se configura con `provideRouter`.
3. `index.html` → tiene `<app-root>`; `main.ts` → llama a `bootstrapApplication`; `app.config.ts` → lista los providers; `app.routes.ts` → guarda el mapa de rutas.
4. Instalar Node.js (1), `npm i -g @angular/cli` (2), `ng new senderos` (3), `cd senderos` (4), `ng serve` (5).
5. **b** (faltan los `()` del signal).
6. Cambió una mayúscula: la app muestra «Senderos» y la prueba espera «senderos». Si el texto nuevo es el correcto, actualizo la prueba; si no, corrijo el signal.
7. En Angular 22: es la versión activa (hasta 2027-06) y tiene LTS hasta 2028-06.
8. `protected readonly lema = signal('Rutas seguras del club');` y en la plantilla `{{ lema() }}`.
 
</details>
 
<details>
<summary><h3>⚫ N02 · Modelos</h3></summary>
 
#### 🔮 Predice (S03).
 
(1) La cabecera muestra 3 sin tocar `app.html`, porque usa `SENDEROS.length`. (2) No compila: `TS2322`.
 
#### ❓ Pregunta de control (S04).
 
`foto` es opcional (`foto?`), así que puede faltar.
 
#### 🤝 Práctica guiada (S05).
 
 
1. Ningún error: una propiedad opcional puede no estar.
2. `TS2741`, una vez por cada sendero que no la tenga (4 con los datos de la guía).
 
#### 📊 Datos (S06).
 
(1) El más grave es el que llega a la persona sin aviso, como un dato de tipo equivocado en la distancia o la dificultad, porque puede llevarla a elegir mal una ruta. (2) Los errores aparecen antes de ejecutar y el editor ayuda a completar con los tipos. (3) No: los tipos desaparecen al compilar; hay que validar al ejecutar. (4) `type Estado = 'abierto' | 'cerrado' | 'precaución';`
 
#### 🛠️ Hazlo tú (S07).
 
 
```ts
export type Servicio= 'camas'|'cocina'|'baño';
export interface Refugio{
    readonly id:string,
    nombre:string,
    capacidad: number,
    senderoId: string,
    tieneAgua:boolean,
    servicio:Servicio[]
}
```
Los dos errores que provoqué y cómo los corregí:
```
src/app/_error-prueba.ts(7,3): error TS2322: Type 'string' is not assignable to type 'number'.
src/app/_error-prueba.ts(14,14): error TS2741: Property 'senderoId' is missing in type '{ id: string; nombre: string; capacidad: number; tieneAgua: false; servicio: never[]; }' but required in type 'Refugio'.
```
 
Corrección: `capacidad: 12` (número, no `'doce'`) y agregar `senderoId: 'canon-viento'`.
 
#### 🏆 Evaluación (S08).
 
 
1. **b** (`?`).
2. **Falso.** La interfaz solo sirve al compilar y desaparece en JavaScript.
3. `TS2322` → el valor no cabe en el tipo; `TS2741` → falta una propiedad obligatoria; `TS2540` → se reasigna algo `readonly`; `Sendero[]` → lista de senderos tipada.
4. **b** (`'media'`).
5. Pensar datos y tipos (1), crear el archivo en `modelos/` (2), escribir y exportar la interfaz (3), importarla (4), compilar y leer errores (5).
6. El `id` identifica al sendero y no debe cambiar; el nombre sí puede corregirse. Si cambiara el `id`, un favorito o un enlace guardado ya no encontraría el sendero.
7. No. Con `string` se aceptaría `'facil'` o `'Media'` y los filtros fallarían sin aviso.
8. `export interface Guia { readonly id: string; nombre: string; telefono?: string; nivel: 'aprendiz' | 'experto'; }`
 
</details>
 
<details>
<summary><h3>🩵 N03 · Componentes</h3></summary>
 
#### 🔮 Predice (S03).
 
(1) Las cuatro tarjetas se ven guardadas y al pulsar «Guardar» su aspecto no cambia, porque el valor está fijo. (2) Se muestra el mensaje del bloque `@empty` del `@for`.
 
#### ❓ Pregunta de control (S04).
 
No compila: Angular no reconoce `app-tarjeta-sendero`.
 
#### 🤝 Práctica guiada (S05).
 
 
1. Con 6 km sale «Media» (no es menor de 5 y sí menor de 10). Con 10 km sale «Larga», porque `10 < 10` es falso.
2. La Cascada (4,2 km) pasa a «Media». Prueba: `setInput('km', 4.2)` y esperar «Media · 4.2 km».
 
#### 📊 Datos (S06).
 
(1) Cada cambio de diseño se repite 3 veces y es fácil olvidar una; con un componente se cambia una vez. (2) Le dice al lector de pantalla si el botón está activado; WCAG 4.1.2 pide que el nombre, el rol y el estado se puedan conocer por programa. (3) Al filtrar cambian las posiciones y Angular tendría que rehacer o reutilizar mal muchas de las 500 tarjetas. (4) Agrupar los archivos por función: cada persona encuentra y cambia lo suyo sin cruzarse.
 
#### 🛠️ Hazlo tú (S07).
 
 
```ts
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Refugio } from '../../modelos/refugio';
 
@Component({
  imports: [RouterLink],
  selector: 'app-tarjeta-refugio',
  styleUrl: './tarjeta-refugio.css',
  templateUrl: './tarjeta-refugio.html',
})
export class TarjetaRefugio {
  readonly refugio = input.required<Refugio>();
  readonly reservar = output<string>();
  reservado = input(false);
}
```
 
```html
@let r = refugio();
 
<article [class.reservado]="reservado()">
  <h3><a [routerLink]="['/refugios', r.id]">{{ r.nombre }}</a></h3>
  <p>Capacidad: {{ r.capacidad }}</p>
 
  @if (r.tieneAgua) {
    <p>Con agua</p>
  }
 
  <ul>
    @for (sv of r.servicio; track sv) {
      <li>
        @switch (sv) {
          @case ('camas') { Camas }
          @case ('cocina') { Cocina }
          @case ('baño') { Baño }
        }
      </li>
    } @empty {
      <li>Sin servicios</li>
    }
  </ul>
 
  <button
    type="button"
    [class.reservado]="reservado()"
    (click)="reservar.emit(r.id)">
    {{ reservado() ? 'Cancelar reserva' : 'Reservar' }}
  </button>
</article>
```
#### 🏆 Evaluación (S08).
 
 
1. **c** (`output()`).
2. **Verdadero.**
3. `{{ s.nombre }}` → escribir texto; `[sendero]="s"` → pasar un dato a un input; `(click)` → reaccionar a un evento; `@default never;` → exigir todos los casos.
4. **b** (falta en `imports`).
5. Click (1), `alternar()` en la tarjeta (2), `emit` del id (3), `alternar($event)` en Inicio (4), se actualiza el signal (5).
6. Varias tarjetas comparten la lista. Inicio baja el estado con un `input` y la tarjeta avisa con un `output`.
7. No. La documentación pide una clave única en `track`; `$index` solo sirve si la lista no cambia.
8. `sendero = input.required<Sendero>();` y `compartir = output<string>();` (emite el id).
 
</details>
 
<details>
<summary><h3>🟢 N04 · Servicios y signals</h3></summary>
 
#### 🔮 Predice (S03).
 
(1) Sí compila, pero cualquiera podría cambiar la lista saltándose las reglas del servicio. (2) Vuelve al número de antes: la primera pulsación agrega y la segunda quita.
 
#### ❓ Pregunta de control (S04).
 
El signal avisa cuando recibe un valor nuevo. `push` modifica el mismo arreglo y los interesados no se enteran.
 
#### 🤝 Práctica guiada (S05).
 
 
1. `readonly hay = computed(() => this.ids().length > 0);` Prueba: empieza en `false` y después de `visitar('a')` es `true`.
2. `limpiar(): void { this.ids.set([]); }` Es mejor `set` porque el valor nuevo no depende del anterior.
 
#### 📊 Datos (S06).
 
(1) Si otra pantalla necesita el texto o debe conservarse al volver. Para compartirlo, mejor en la URL. (2) Quita el código que no se usa: se descargan menos datos. (3) En el servicio es más rápido y claro: no hay que pintar nada. (4) Parece cómodo al principio, pero mezcla responsabilidades, cuesta probarlo y todos editan el mismo archivo.
 
#### 🛠️ Hazlo tú (S07).
 
 
```ts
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
```
#### 🏆 Evaluación (S08).
 
 
1. **b** (`inject()`).
2. **Falso.** Hay una sola instancia compartida.
3. `set` → reemplaza el valor; `update` → calcula desde el anterior; `computed` → deriva de otros signals; `asReadonly` → expone sin permitir escribir.
4. **b**.
5. Click (1), la tarjeta emite el id (2), Inicio llama `favoritos.alternar` (3), `update` cambia el signal (4), se recalcula el total y se repinta (5).
6. Así solo los métodos del servicio cambian la lista. Evita que un componente la modifique y rompa las reglas.
7. Al cambiar de ruta, Inicio se destruye y se pierden los favoritos; además, la página Favoritos no puede leerlos.
8. `estado = signal<'sol'|'lluvia'>('sol')` privado; `seguro = computed(() => this.estado() === 'sol')`; métodos `marcarSol()` y `marcarLluvia()`.
 
</details>
 
<details>
<summary><h3>🟠 N05 · Rutas</h3></summary>
 
#### 🔮 Predice (S03).
 
(1) La URL queda en `/` y se ve Inicio. (2) No coincide: las rutas distinguen mayúsculas, así que sale la 404.
 
#### ❓ Pregunta de control (S04).
 
El comodín atraparía todo: `/favoritos` mostraría la 404.
 
#### 🤝 Práctica guiada (S05).
 
 
1. `club → acerca` **sí** necesita `pathMatch: 'full'`: sin él, `/club/lo-que-sea` también coincidiría por prefijo y se redirigiría.
2. Si el menú esperaba 3 enlaces y ahora hay más, Vitest dice `expected N to be 3`; la línea que lo arregla es `toBe(8)` (el menú actual tiene 8 enlaces).
 
```ts
{path:'acerca',component: Acerca, title: 'Acerca del Club'},
{path: 'club', redirectTo: 'acerca', pathMatch: 'full'},
```
 
#### 📊 Datos (S06).
 
(1) «Detalle del sendero»: describe el contenido, como pide WCAG 2.4.2; «Página 3» no dice nada. (2) 5,7 kB es poco. Si cada página pesara 200 kB, las cargaría de forma diferida. (3) El 404 real informa bien a buscadores y herramientas; la 404 de la app mantiene el menú y ofrece salida. (4) «No encontramos ese sendero. Revisa la dirección o vuelve a la lista.» Dice qué pasó, qué hacer y trae un enlace.
 
#### 🛠️ Hazlo tú (S07).
 
 
Página `guia-seguridad` con 3 consejos:
 
```html
<h2>Guía de seguridad</h2>
<p>Antes de salir, lee estos tres consejos. Caminar seguro empieza en casa.</p>
 
<ol class="consejos">
  <li>
    <h3>Lleva agua</h3>
    <p>Calcula al menos un litro por persona por cada dos horas de camino: en muchos senderos no hay fuentes.</p>
  </li>
  <li>
    <h3>Revisa el clima</h3>
    <p>La niebla y el viento cambian en minutos. Si el cielo se cierra, devuélvete: la cima siempre estará ahí.</p>
  </li>
  <li>
    <h3>Avisa tu ruta</h3>
    <p>Cuéntale a alguien qué sendero tomas y a qué hora piensas volver.</p>
  </li>
</ol>
```
 
Ruta, redirección `ayuda → guia` y comodín al final de `app.routes.ts`:
 
```ts
{path: 'guia', component: GuiaSeguridad,title: 'Guía de seguridad'},
// ...
{path: 'ayuda', redirectTo: 'guia', pathMatch: 'full'},
// ...
{path:'**', component: NoEncontrada, title:'Página no encontrada'},
```
 
Enlace en el menú (`app.html`), con `routerLinkActive`:
 
```html
<a routerLink="/guia" routerLinkActive="activo">Guía</a>
```
 
La 404 muestra la URL escrita y enlaza a la guía:
 
```ts
export class NoEncontrada {
  protected readonly router = inject(Router);
}
```
 
```html
<h2>Este sendero no existe</h2>
<p>La dirección que escribiste no lleva a ninguna página.</p>
<p class="url">Escribiste: <code>{{ router.url }}</code></p>
 
<p>
  <a routerLink="/guia">Lee la guía de seguridad</a> ·
  <a routerLink="/">Volver al inicio</a>
</p>
```
 
Pruebas (`app.routes.spec.ts` y `app.spec.ts`):
 
```ts
it('una dirección desconocida cae en la 404 de la app y muestra lo que se escribió', async () => {
  const harness = await ir('/xyz');
  expect(titulo()).toBe('Página no encontrada');
  expect(harness.routeNativeElement?.textContent).toContain('/xyz');
  expect(harness.routeNativeElement?.querySelector('a[href="/guia"]')).toBeTruthy();
});
 
expect(html.querySelectorAll('nav a').length).toBe(8);
```
 
#### 🏆 Evaluación (S08).
 
 
1. **b** (`<router-outlet />`).
2. **Falso.** Usa la primera ruta que coincide.
3. `path` → parte de la URL; `title` → texto de la pestaña; `redirectTo` → enviar a otra ruta; `**` → atrapar lo desconocido.
4. **b** (`{exact: true}`).
5. `routerLink` cambia la URL (1), el router busca la primera coincidencia (2), encuentra `ListaSenderos` (3), lo pinta en el outlet (4), actualiza el título (5).
6. `**` coincide con cualquier URL y el router se detiene ahí.
7. Mala decisión: `href` recarga toda la app y se pierde el estado; además no sirve con `routerLinkActive` como `routerLink`.
8. `{ path: 'eventos', component: Eventos, title: 'Eventos' }`, `{ path: 'agenda', redirectTo: 'eventos', pathMatch: 'full' }` y al final `{ path: '**', component: NoEncontrada }`.
 
</details>
 
<details>
<summary><h3>🟡 N06 · Parámetros</h3></summary>
 
#### 🔮 Predice (S03).
 
(1) Dos: Laguna del Cóndor y Mirador de la Niebla. (2) Coincide `senderos/:id`, `id()` vale `volcan` y aparece el aviso de que el sendero no existe.
 
#### ❓ Pregunta de control (S04).
 
El router reutiliza el componente y actualiza el input `id`; el `computed` vuelve a buscar el sendero.
 
#### 🤝 Práctica guiada (S05).
 
 
1. `[routerLink]="['/regiones', aSlug(s.region)]"`
2. Si `regiones/:region` va después de `**`, nunca se alcanza: siempre sale la 404. Con tilde, «Páramo alto» daría `páramo-alto` y no coincidiría con una URL sin tilde; por eso `aSlug` normaliza con `NFD` y quita las marcas (queda `paramo-alto`).
 
```ts
export function aSlug(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replaceAll(' ', '-');
}
```
 
#### 📊 Datos (S06).
 
(1) Quien recibe el enlace ve la lista sin filtrar; en Senderos el filtro viaja en la URL. (2) Se entiende al leerlo; la desventaja es que debe ser único y cambiarlo rompe enlaces. (3) Mal: CWE-598 advierte que los datos sensibles en la URL quedan en historial y registros. (4) `?vista=lista|tarjetas`, para compartir la misma vista.
 
#### 🛠️ Hazlo tú (S07).
 
 
`ListaSenderos` con el orden en la URL (`?orden=distancia|nombre`), sin mutar la lista original:
 
```ts
readonly dificultad = input<Dificultad>();
readonly orden = input<'nombre' | 'distancia'>();
 
protected readonly visibles = computed(() => {
  const nivel =  this.dificultad();
  const base = nivel ? this.catalogo.porDificultad(nivel) : this.catalogo.todos();
  // Se copia antes de ordenar: sort() muta el arreglo y el catálogo no debe cambiar.
  const lista = [...base];
  if (this.orden() === 'distancia') {
    return lista.sort((a, b) => a.distanciaKm - b.distanciaKm);
  }
  if (this.orden() === 'nombre') {
    return lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  }
  return lista;
});
```
 
Enlaces que conservan la dificultad con `queryParamsHandling="merge"`:
 
```html
<a routerLink="/senderos" [queryParams]="{ orden: 'nombre' }" queryParamsHandling="merge">A–Z</a>
<a routerLink="/senderos" [queryParams]="{ orden: 'distancia' }" queryParamsHandling="merge">Más cortos primero</a>
```
 
Botón «Volver a la lista» en el detalle:
 
```ts
protected volverALista(): void {
  this.router.navigate(['/senderos'], { queryParams: { orden: 'distancia' } });
}
```
 
```html
<button type="button" (click)="volverALista()">Volver a la lista</button>
```
 
Prueba con `RouterTestingHarness`:
 
```ts
it('/senderos?orden=distancia pone primero la Cascada Escondida', async () => {
  const harness = await ir('/senderos?orden=distancia');
  const primera = harness.routeNativeElement?.querySelector('app-tarjeta-sendero h3');
  expect(primera?.textContent).toContain('Cascada Escondida');
});
```
 
#### 🏆 Evaluación (S08).
 
 
1. **b** (`:`).
2. **Falso.** En el `path` van los parámetros de ruta; los de consulta no se declaran.
3. `/senderos/canon-viento` → `id = canon-viento`; `?dificultad=alta` → `dificultad = alta`; `/senderos` → todos; `/regiones/valle-verde` → `region = valle-verde`.
4. **b**.
5. El router compara con `senderos/:id` (1), extrae el id (2), crea `DetalleSendero` (3), entrega el input (4), el `computed` busca el sendero (5).
6. El input no recibe nada porque los nombres deben coincidir. Si es obligatorio, falla; si no, queda `undefined`.
7. En la URL: se puede compartir y sobrevive al recargar y al botón «Atrás».
8. `{ path: 'senderos/:id/opiniones/:n', component: Opinion }` con `id = input.required<string>()` y `n = input.required<string>()`.
 
</details>
 
<details>
<summary><h3>🔷 N07 · Hijas y carga diferida</h3></summary>
 
#### 🔮 Predice (S03).
 
(1) `/senderos/canon-viento/resumen`, con Resumen activa. (2) El chunk `opiniones-*.js`.
 
#### ❓ Pregunta de control (S04).
 
Ya no sería diferida: el `import` de arriba mete Opiniones en el paquete inicial.
 
#### 🤝 Práctica guiada (S05).
 
 
1. `routerLink="mapa"` **sin barra**: es relativo al detalle y lleva a `/senderos/:id/mapa`; con barra iría a `/mapa` (404).
2. Con `component: Mapa` (anticipada) el chunk `mapa` desaparece de «Lazy chunk files» y sus ~0,5 kB pasan al paquete inicial. *(Predicción razonada; no la medí.)*
 
```ts
{
    path: 'mapa',
    loadComponent: () => import('./paginas/detalle-sendero/mapa/mapa'),
    title: 'Mapa del sendero',
},
```
 
#### 📊 Datos (S06).
 
(1) Con 758 bytes el ahorro es pequeño, pero la pestaña crecerá (en nuestro build ya pesa 4,37 kB). (2) Habría que pedir otro archivo antes de pintar lo principal; la recomendación es cargar de inmediato la página de entrada. (3) Gana un inicio liviano; pierde con una pequeña espera la primera vez que abre cada página. (4) La zona de guías: comparar «Initial total» antes y después.
 
#### 🛠️ Hazlo tú (S07).
 
 
Pestaña `fotos` diferida (`export default`), con tres marcadores con `alt`:
 
```ts
export default class Fotos {
  readonly id = input.required<string>();
 
  // Tres marcadores de posición (los archivos viven en public/fotos/).
  protected readonly marcadores = computed(() =>
    [1, 2, 3].map((n) => ({
      src: `fotos/marcador-${n}.svg`,
      alt: `Foto ${n} del sendero ${this.id()} (marcador de posición)`,
    })),
  );
}
```
 
```html
<h3>Fotos de «{{ id() }}»</h3>
<section class="galeria">
  @for (f of marcadores(); track f.src) {
    <figure>
      <img [src]="f.src" [alt]="f.alt" width="200" height="140" />
    </figure>
  }
</section>
```
 
```ts
{
    path: 'fotos',
    loadComponent: () => import('./paginas/detalle-sendero/fotos/fotos'),
    title: 'Fotos del sendero',
},
```
 
Línea de «Lazy chunk files» (build final):
 
```
chunk-B8-YVA34.js | opiniones |  4.37 kB | 1.60 kB
chunk-CevBTH0b.js | fotos     |  1.25 kB | 703 bytes
chunk-DiwyNORF.js | mapa      | 509 bytes | 509 bytes
```
 
`fotos` pesa ~4× menos que `opiniones`: opiniones incluye el formulario `NuevaOpinion`, fotos solo una lista.
 
Prueba:
 
```ts
it('la pestaña Fotos pone su título y muestra tres imágenes con alt', async () => {
  const harness = await ir('/senderos/laguna-condor/fotos');
  expect(titulo()).toBe('Fotos del sendero');
  const imagenes = Array.from(harness.routeNativeElement?.querySelectorAll('img') ?? []);
  expect(imagenes.length).toBe(3);
  expect(imagenes.every((i) => (i.getAttribute('alt') ?? '').length > 0)).toBe(true);
});
```
 
#### 🏆 Evaluación (S08).
 
 
1. **b** (`loadComponent`).
2. **Verdadero.**
3. `children` → rutas dentro de una ruta; `loadChildren` → grupo de rutas a demanda; `export default` → devolver `import()` directo; Lazy chunk files → lista de archivos diferidos.
4. **b** (`routerLink="opiniones"`).
5. Click (1), el router encuentra la hija (2), ejecuta `loadComponent` (3), descarga el chunk (4), pinta en el outlet (5).
6. Que la ruta use `loadComponent` y no `component`, y que Opiniones no se importe de forma fija en otro archivo del inicio.
7. No. Es una página principal; diferirla puede empeorar el LCP.
8. `/club` con `historia` (por defecto, anticipada), `eventos` y `galeria` (diferidas).
 
</details>
 
<details>
<summary><h3>🔴 N08 · Guards</h3></summary>
 
#### 🔮 Predice (S03).
 
(1) `/login?volver=%2Fadmin`. (2) A `/admin`, porque la sesión ya está activa.
 
#### ❓ Pregunta de control (S04).
 
Dentro de un parámetro de consulta, la `/` se codifica como `%2F`.
 
#### 🤝 Práctica guiada (S05).
 
 
1. Antes de `navigateByUrl('/favoritos')` agrego `TestBed.inject(Favoritos).alternar('laguna-condor')`.
2. `readonly aviso = input<string>();` en `ListaSenderos` (llega desde `?aviso=` gracias a `withComponentInputBinding`).
 
```ts
export const favoritosGuard: CanActivateFn = () => {
  const favoritos = inject(Favoritos);
  const router = inject(Router);
  if (favoritos.total() > 0) {
    return true;
  }
  return router.createUrlTree(['/senderos'], { queryParams: { aviso: 'sin-favoritos' } });
};
```
 
#### 📊 Datos (S06).
 
(1) Falso: el guard corre en el navegador y se puede saltar; el servidor debe comprobar permisos. (2) Hay muchísimas apps y el daño de un acceso indebido es alto. (3) La persona entiende qué pasa y puede iniciar sesión y volver. (4) Sesión válida, rol de guía y permiso sobre cada dato, en cada petición.
 
#### 🛠️ Hazlo tú (S07).
 
 
Servicio `Config`, `betaGuard` y la ruta `mapa-3d` antes del comodín:
 
```ts
@Service()
export class Config {
  private readonly _beta = signal(false);
  readonly beta = this._beta.asReadonly();
 
  activarBeta(): void {
    this._beta.set(true);
  }
 
  desactivarBeta(): void {
    this._beta.set(false);
  }
}
```
 
```ts
export const betaGuard: CanMatchFn = () => inject(Config).beta();
```
 
```ts
{path: 'mapa-3d', component: Mapa3d, canMatch: [betaGuard], title: 'Mapa 3D (beta)'},
```
 
Pruebas (una por caso):
 
```ts
it('sin beta, /mapa-3d cae en la página no encontrada', async () => {
  const harness = await ir('/mapa-3d');
  expect(titulo()).toBe('Página no encontrada');
  expect(harness.routeNativeElement?.textContent).not.toContain('Mapa 3D');
});
 
it('con beta, /mapa-3d muestra la página', async () => {
  TestBed.inject(Config).activarBeta();
  const harness = await ir('/mapa-3d');
  expect(titulo()).toBe('Mapa 3D (beta)');
  expect(harness.routeNativeElement?.textContent).toContain('Mapa 3D (beta)');
});
```
 
**Por qué `canMatch` y no `canActivate`:** `canActivate` se evalúa **cuando la ruta ya coincidió**: el router ya decidió que `/mapa-3d` existe, así que solo puede bloquear o redirigir, y quien lo prueba descubre que la página existe. Con `canMatch` devolviendo `false`, el router **descarta esa ruta y sigue buscando**: llega al comodín `**` y muestra la 404, exactamente como si la página no existiera. Además, una ruta diferida que no coincide ni siquiera descarga su código.
 
#### 🏆 Evaluación (S08).
 
 
1. **c** (`canDeactivate`).
2. **Falso.** Los datos se protegen en el servidor.
3. `true` → sigue; `false` → se bloquea; `UrlTree` → redirige; `Observable` → usa el primer valor.
4. **b**.
5. Encuentra la ruta `admin` (1), ejecuta `sesionGuard` (2), `activa()` es falso (3), devuelve `UrlTree` (4), Login recibe `volver` (5).
6. La prueba navegaba a `/favoritos` sin favoritos y el guard redirigía, así que el título era otro. Se agrega un favorito antes de navegar.
7. `canMatch`: si devuelve `false` el router sigue buscando y no carga el código de esa ruta.
8.
```ts
export const luciaGuard: CanActivateFn = () =>
  inject(Sesion).nombre() === 'Lucía' || inject(Router).createUrlTree(['/login']);
```
 
</details>
 
<details>
<summary><h3>🟣 N09 · HTTP y resolvers</h3></summary>
 
#### 🔮 Predice (S03).
 
(1) No se crea `DetalleSendero`; se termina en `/no-encontrada`. (2) Primero «Cargando senderos…» (`isLoading`) y después las tarjetas.
 
#### ❓ Pregunta de control (S04).
 
Para provocar el error cuando queremos, sin depender de la red.
 
#### 🤝 Práctica guiada (S05).
 
 
1. Si el JSON trae `estrellas: 7`, TypeScript **no** lo detecta al ejecutar: los tipos desaparecen al compilar y los datos del servidor no se validan solos (haría falta validar en tiempo de ejecución).
2. Así está en `opiniones.html`:
 
```html
} @else if (opiniones.error()) {
  <p>Aún no hay opiniones de este sendero.</p>
  <button type="button" (click)="opiniones.reload()">Reintentar</button>
} @else {
```
 
#### 📊 Datos (S06).
 
(1) Sí: los datos se actualizan sin volver a publicar y la app maneja carga y error. (2) El segundo: explica qué pasó y qué hacer. (3) Pidiendo solo uno, por ejemplo `/api/senderos/:id`. (4) El menú y la cabecera, un «Cargando…» y, si tarda mucho, la opción de reintentar.
 
#### 🛠️ Hazlo tú (S07).
 
 
Servicio `Refugios` con `httpResource`, lectura segura con `hasValue()` y `porSendero()`:
 
```ts
@Service()
export class Refugios {
  private readonly recurso = httpResource<Refugio[]>(() => '/datos/refugios.json', {
    defaultValue: [],
  });
 
  readonly todos = computed(() => (this.recurso.hasValue() ? this.recurso.value() : []));
  readonly cargando = this.recurso.isLoading;
  readonly error = this.recurso.error;
 
  porSendero(id: string): Refugio[] {
    return this.todos().filter((r) => r.senderoId === id);
  }
 
  reintentar(): void {
    this.recurso.reload();
  }
}
```
 
Los refugios en la pestaña Resumen, con los tres estados:
 
```html
@if (refugios.cargando()) {
  <p role="status">Cargando refugios…</p>
} @else if (refugios.error()) {
  <p role="alert">No pudimos cargar los refugios. Intenta de nuevo.</p>
  <button type="button" (click)="refugios.reintentar()">Reintentar</button>
} @else {
  <ul>
    @for (r of cercanos(); track r.id) {
      <li>
        <a [routerLink]="['/refugios', r.id]">{{ r.nombre }}</a>
        · {{ r.capacidad }} personas{{ r.tieneAgua ? ' · con agua' : '' }}
      </li>
    } @empty {
      <li>Este sendero aún no tiene refugios.</li>
    }
  </ul>
}
```
 
Pruebas con `HttpTestingController` (lista y error 500):
 
```ts
it('con error 500 avisa, no se rompe y la lista queda vacía', async () => {
  TestBed.tick();
  backend.expectOne(URL_REFUGIOS).flush('caído', { status: 500, statusText: 'Server Error' });
  await TestBed.inject(ApplicationRef).whenStable();
 
  expect(servicio.error()).toBeTruthy();
  expect(servicio.todos()).toEqual([]);
  expect(servicio.porSendero('laguna-condor')).toEqual([]);
});
```
 
**Probé el 404 a propósito:** renombré `refugios.json` y abrí `/senderos/laguna-condor/resumen`: la persona ve **«No pudimos cargar los refugios. Intenta de nuevo.»** con un botón «Reintentar»; la página no se rompe y no hay excepciones. Corregido el nombre, vuelven a aparecer los refugios.
 
#### 🏆 Evaluación (S08).
 
 
1. **c** (`isLoading`).
2. **Falso.** Para POST se usa `HttpClient`.
3. `httpResource` → leer datos como signals; `HttpClient` → enviar cambios; `ResolveFn` → datos antes de entrar; `RedirectCommand` → redirigir desde el resolver.
4. **b**.
5. Encuentra `senderos/:id` (1), ejecuta el resolver (2), pide la lista (3), no encuentra el id (4), redirige (5).
6. Se leía `value()` cuando había error, y eso lanza una excepción. Se usa `hasValue()` antes de leer.
7. Con resolver la página aparece completa, pero la navegación puede parecer detenida; con `httpResource` cambia al instante y muestra la carga.
8.
```ts
export const regionResolver: ResolveFn<Sendero[]> = (route) => {
  const router = inject(Router);
  return inject(HttpClient).get<Sendero[]>('/datos/senderos.json').pipe(
    map((l) => {
      const r = l.filter((s) => aSlug(s.region) === route.paramMap.get('region'));
      return r.length ? r : new RedirectCommand(router.parseUrl('/no-encontrada'));
    }),
  );
};
```
 
</details>
 
<details>
<summary><h3>🫒 N10 · Formularios</h3></summary>
 
#### 🔮 Predice (S03).
 
(1) Salen los mensajes de campos obligatorios y se agendan 0 salidas. (2) El guard pregunta antes de salir; después de agendar con datos válidos, deja salir sin preguntar.
 
#### ❓ Pregunta de control (S04).
 
`dirty()` indica que hay cambios que se pueden perder. Un formulario vacío es inválido, pero no hay nada que perder.
 
#### 🤝 Práctica guiada (S05).
 
 
1. `@if (opinion.autor().touched() && opinion.autor().invalid()) { @for (e of opinion.autor().errors(); track e.kind) { … } }`; igual para `estrellas`.
2. `[disabled]="opinion().invalid()"`: lee el estado del formulario completo; como el botón no deja enviar un formulario inválido, el mensaje de éxito solo sale con datos válidos.
 
```ts
form(this.modelo, (campo) => {
  required(campo.autor, { message: 'Escribe tu nombre' });
  required(campo.texto, { message: 'Cuéntanos algo del sendero' });
  minLength(campo.texto, 10, { message: 'Usa al menos 10 caracteres' });
  min(campo.estrellas, 1, { message: 'Mínimo 1 estrella' });
  max(campo.estrellas, 5, { message: 'Máximo 5 estrellas' });
});
```
 
#### 📊 Datos (S06).
 
(1) «Ese correo no es válido»: dice qué campo y qué problema (WCAG 3.3.1). (2) Diferir Planear. (3) Porque la validación del navegador se puede saltar. (4) Al salir del campo: avisa a tiempo sin interrumpir mientras se escribe.
 
#### 🛠️ Hazlo tú (S07).
 
 
Formulario `Contacto` con su esquema de validación (el modelo no usa `null`):
 
```ts
const VACIO = { nombre: '', correo: '', mensaje: '' };
 
protected readonly contacto = form(
  this.modelo,
  (campo) => {
    required(campo.nombre, { message: 'Escribe tu nombre' });
    required(campo.correo, { message: 'El correo es obligatorio' });
    email(campo.correo, { message: 'Ese correo no es válido' });
    required(campo.mensaje, { message: 'Cuéntanos qué quieres saber' });
    minLength(campo.mensaje, 20, { message: 'Cuéntanos un poco más (mínimo 20 caracteres)' });
    maxLength(campo.mensaje, 500, { message: 'El mensaje es muy largo (máximo 500 caracteres)' });
  },
  {
    submission: {
      action: async (f) => {
        this.enviado.set(true);
        f().reset({ ...VACIO });
      },
    },
  },
);
```
 
Guard genérico, usado en `Planear` y en `Contacto`:
 
```ts
export interface ConCambios {
  tieneCambios(): boolean;
}
 
export const cambiosGuard: CanDeactivateFn<ConCambios> = (componente) => {
  return componente.tieneCambios()
    ? confirm('Tienes cambios sin guardar. ¿Seguro que quieres salir?')
    : true;
};
```
 
```ts
canDeactivate: [cambiosGuard],
```
 
Pruebas (formulario inválido y guard con `vi.spyOn(window, 'confirm')`):
 
```ts
it('el formulario inválido muestra un error claro por campo y no envía', async () => {
  const fixture = await crear();
  const [nombre, correo] = fixture.nativeElement.querySelectorAll('input');
  const mensaje = fixture.nativeElement.querySelector('textarea');
  escribir(nombre, '');
  escribir(correo, 'no-es-un-correo');
  escribir(mensaje, 'Muy corto');
  await fixture.whenStable();
  fixture.nativeElement.querySelector('button[type="submit"]').click();
  await fixture.whenStable();
 
  const texto = fixture.nativeElement.textContent;
  expect(texto).toContain('Escribe tu nombre');
  expect(texto).toContain('Ese correo no es válido');
  expect(texto).toContain('mínimo 20 caracteres');
  expect(texto).not.toContain('Recibimos tu mensaje');
});
 
it('con cambios pregunta y respeta un «Cancelar»', () => {
  const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false);
  expect(ejecutar({ tieneCambios: () => true })).toBe(false);
  expect(confirmar).toHaveBeenCalledOnce();
});
```
 
#### 🏆 Evaluación (S08).
 
 
1. **b** (`[formField]`).
2. **Falso.** Solo se ejecuta si es válido.
3. `touched` → pasó por el campo; `dirty` → cambió el valor; `invalid` → no cumple una regla; `errors` → lista de errores.
4. **b** (`min` y `max`).
5. `[formRoot]` evita el envío nativo (1), `submit` marca todo como tocado (2), el esquema confirma (3), `action` agenda (4), `reset` limpia `dirty` (5).
6. Porque `reset` deja `dirty()` en falso.
7. No conviene: la guía oficial pide no iniciar con `null`; para texto se usa `''`.
8.
```ts
form(modelo, (p) => {            // modelo: { nombre: '', correo: '', personas: 1, telefono: '' }
  required(p.nombre, { message: 'Escribe tu nombre' });
  required(p.correo, { message: 'Escribe tu correo' });
  email(p.correo, { message: 'Ese correo no es válido' });
  min(p.personas, 1, { message: 'Mínimo 1 persona' });
  max(p.personas, 12, { message: 'Máximo 12 personas' });
  required(p.telefono, { message: 'Escribe un teléfono' });
});
```
 
</details>
 
<details>
<summary><h3>🟤 N11 · Pruebas y publicación</h3></summary>
 
#### 🔮 Predice (S03).
 
(1) Falla la prueba del sendero inexistente, con un error del tipo «Cannot match any routes». (2) Con los datos de la guía, vuelve a unos 94,73 kB de transferencia.
 
#### ❓ Pregunta de control (S04).
 
Porque se hacen peticiones durante la navegación (resolver) y otras después, al crear la página.
 
#### 🤝 Práctica guiada (S05).
 
 
1. (94,73 − 79,02) / 94,73 = **16,6 %**, igual que la guía.
2. La otra ruta que difiero es **Contacto** (ver la tabla de tamaños en «Hazlo tú»); miro «Initial total».
 
```ts
{
    path: 'contacto',
    loadComponent: () => import('./paginas/contacto/contacto').then((m) => m.Contacto),
    canDeactivate: [cambiosGuard],
    title: 'Contacto',
},
```
 
#### 📊 Datos (S06).
 
(1) Según la guía, Signal Forms (N10), con 18,5 kB. Valió por la validación y los mensajes, y diferirlo recuperó casi todo. (2) Que 20 son un comienzo: lo importante es cubrir lo crítico y correrlas en cada cambio (hoy tenemos 120).
 
#### 🛠️ Hazlo tú (S07).
 
 
**Pruebas:** el guard beta (N08) y el contacto (N10) tienen sus pruebas en `app.routes.spec.ts` y `contacto.spec.ts`; las **120 pruebas** (32 archivos) pasan en verde.
 
**Tabla de tamaños** (`ng build`, «Initial total»):
 
| Estado | Sin comprimir | Transferencia | Cambio (transf.) |
|---|---|---|---|
| A · Planear y Contacto anticipadas | 382,95 kB | 100,97 kB | — |
| B · solo Planear diferida (guía) | 379,60 kB | 100,65 kB | −0,32 kB (−0,3 %) |
| **C · Planear y Contacto diferidas (decisión)** | **312,88 kB** | **85,48 kB** | **−15,17 kB vs B (−15,1 %)** |
 
**Lección:** diferir solo Planear casi no ahorró nada, porque Contacto seguía trayendo Signal Forms en el paquete inicial. Al diferir **las dos** páginas que usan formularios, la librería salió del inicio y quedó en un chunk compartido a demanda.
 
**Build final:** 317,06 kB / 86,43 kB. Chunk diferido más pesado: el compartido de Signal Forms, 62,41 kB / 15,28 kB. El resto: opiniones 4,37 kB, planear 3,00 kB, contacto 2,91 kB, admin-routes 2,07 kB, fotos 1,25 kB, sendero-cercano 1,14 kB y mapa 509 bytes. (La tabla muestra la comparación hecha antes de los últimos cambios de estilo.)
 
**Enlace directo y 404 de la app:** serví `dist/arena-u/browser/` con un servidor estático con respaldo a `index.html` (`npx serve -s dist/arena-u/browser`) y abrí en un navegador:
- `/senderos/canon-viento` → redirige a `/senderos/canon-viento/resumen`, título «Resumen del sendero».
- `/xyz` → muestra la 404 **de Angular** («Este sendero no existe», con «Escribiste: /xyz»), no la del servidor.
- Sin errores en la consola del navegador.
 
**Notas de versión · Senderos 2.0:** Senderos permite explorar senderos y refugios de montaña del club: lista filtrable por dificultad y ordenable por distancia (ambos guardados en la URL, así que cualquier enlace abre la lista ya filtrada), detalle con pestañas (resumen con refugios cercanos, opiniones con formulario, mapa, fotos y planear salida), páginas por región, favoritos con aviso cuando no hay ninguno, formulario de contacto, zona de guías protegida con inicio de sesión que devuelve a la página a la que se iba, y un mapa 3D en beta oculto para el público. Los datos llegan por HTTP con estados de carga y error, y los ids que no existen redirigen a la página no encontrada. Se comprobó con 120 pruebas automáticas (rutas, guards, resolvers, formularios y servicios con un servidor HTTP falso, incluyendo el caso de error 500), con `ng build` midiendo el paquete inicial (86,43 kB de transferencia en el build final, con Planear y Contacto diferidas) y abriendo en un navegador el enlace directo `/senderos/canon-viento` y una URL inexistente, que muestra la 404 de la app.
 
#### 🏆 Evaluación (S08).
 
 
1. **b** (`RouterTestingHarness`).
2. **Falso.** Se descargan cuando se necesitan.
3. Raw size → sin comprimir; Transfer size → tamaño al viajar; `dist/…/browser` → carpeta a publicar; respaldo SPA → responder `index.html`.
4. **b**.
5. Elegir una ruta secundaria (1), medir con `ng build` (2), cambiar a `loadComponent` (3), medir otra vez (4), correr las pruebas (5).
6. La página se ve y funciona igual; solo cambia cuándo se descarga su código, y por eso baja el «Initial total».
7. No. Una prueba en rojo es un fallo conocido: primero se entiende y se corrige.
8.
```ts
// En app.routes.spec.ts, dentro de it.each([...]):
['/acerca', 'Acerca del Club'],
// ...
])('pone el título de %s', async (direccion, esperado) => {
  await ir(direccion);
  expect(titulo()).toBe(esperado);
});
```
 
</details>
 
<a id="s2"></a>
 
## 🧠 2. Cierres: mapa conceptual, 60 segundos y reflexión
 
| Nivel | Hojas vacías del mapa (de izquierda a derecha) |
|---|---|
| N01 | `ng test` (CLI) · `app.config.ts` · `<router-outlet />` · Vitest |
| N02 | tipos · `string` · opcional `?` · `TS2741` |
| N03 | `computed`/estado · `@if` · `app-tarjeta-sendero` · `expect` |
| N04 | estado compartido · servicio · `set` · `inject` |
| N05 | `redirectTo` · página activa · cambia la URL · primera coincidencia |
| N06 | `:region` · `?orden` · `dificultad()` · `queryParams` |
| N07 | pestañas · sin `/` · `loadChildren` · Initial total |
| N08 | sesión · si no, 404 · `volver` · permisos |
| N09 | `value` · `defaultValue` · antes de entrar · `expectOne` |
| N10 | datos · `max` · `touched` · `canDeactivate` |
| N11 | guards · Initial total · `loadComponent` · enlace directo |
 
**N01.** *60 s:* `ng serve` compila y levanta el servidor; el navegador abre `index.html`, `main.ts` arranca `App` y su plantilla muestra «Senderos». *Me costó:* ver cómo se conectan esos tres archivos. *Si falla una prueba:* leer Expected, Received y la línea antes de cambiar código.
 
**N02.** *60 s:* una unión solo acepta los textos previstos y TypeScript avisa si escribo otro. *Error:* `TS2741`, porque señala la propiedad que olvidé. *Modelaría distinto:* los servicios como unión, no texto libre.
 
**N03.** *60 s:* click en la tarjeta, `output` emite el id, Inicio alterna y el contador se actualiza. *Me costó:* los outputs y `$event`. *Reutilizaría:* una tarjeta en un catálogo de productos.
 
**N04.** *60 s:* los favoritos viven en un servicio porque Inicio se destruye al cambiar de ruta y otras páginas los necesitan. *Movería:* el estado de sesión. *Aún me cuesta:* saber cuándo usar `computed`.
 
**N05.** *60 s:* `routerLink` cambia la URL, el router toma la primera coincidencia, pinta el componente y cambia el título. *Me sorprendió:* que el orden importe (el `**` mal puesto ocultaba rutas). *Ordenaría:* específicas primero y comodín al final.
 
**N06.** *60 s:* `:id` coincide con `canon-viento`, llega como input, se busca el sendero y la ruta pone el título. *Me costó:* conservar la consulta al navegar. *App con filtros en la URL:* una tienda en línea.
 
**N07.** *60 s:* Opiniones usa `loadComponent`; su archivo solo se pide al abrir la pestaña. *Diferiría:* la configuración de una app. *Me costó:* los enlaces relativos.
 
**N08.** *60 s:* sin sesión, el guard manda a `/login?volver=…`; no es seguridad completa porque corre en el navegador. *Protegería:* el perfil. *Me confunde:* `canMatch` frente a `canActivate`.
 
**N09.** *60 s:* primero ve «Cargando», luego el mensaje de error; en el detalle se puede reintentar donde hay botón. *Mensaje:* «No pudimos cargar los datos. Intenta de nuevo.» *Me costó:* elegir entre resolver y recurso.
 
**N10.** *60 s:* si escribo en Planear y cambio de pestaña, el guard pregunta antes de perder los datos. *Mejoraría:* los formularios de inscripción. *Me costó:* validar el número de personas.
 
**N11.** *60 s:* está lista porque las pruebas pasan, medimos el build y el enlace directo funciona. *Confianza:* la navegación real a las rutas. *Para la versión 2:* validar los datos del servidor.
 
