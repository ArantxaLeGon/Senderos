<div align="center">
 
# 🏔️ Senderos 🥾
 
### Explora senderos y refugios de montaña
 
![Angular 22](https://img.shields.io/badge/Angular-22-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vitest 120 en verde](https://img.shields.io/badge/Vitest-120_en_verde-2EA44F?style=for-the-badge&logo=vitest&logoColor=white)
![Paquete inicial 85,58 kB](https://img.shields.io/badge/Paquete_inicial-85,58_kB-8A2BE2?style=for-the-badge)
 
</div>
 
---
 
> [!NOTE]
> Proyecto de la guía *Rutas en Angular 22*. El club y sus datos son de ficción.
 
**👩‍💻 Autora:** Arantxa · Programa ADSO · SENA · Ficha 3409872
 
## ✨ Funcionalidades
 
- 🥾 **Senderos:** lista con filtro por dificultad y orden por distancia o nombre. Ambos se guardan en la URL, así que un enlace abre la lista ya filtrada.
- 🔎 **Detalle:** pestañas de resumen (con refugios cercanos), opiniones, mapa, fotos y planear salida.
- 🏕️ **Refugios:** lista y detalle de cada uno, con su sendero asociado.
- ⭐ **Extras:** senderos por región, favoritos, mochila y contacto.
- 📝 **Formularios:** validación y aviso antes de salir con cambios sin guardar.
- 🔐 **Zona de guías:** requiere iniciar sesión y devuelve a la página a la que se iba. El acceso es simulado, no es seguridad real.
- 🗻 **Mapa 3D (beta):** oculto para el público.
- 🚧 **Página 404:** muestra la dirección que se escribió.
 
## 🧭 El viaje de una URL
 
```mermaid
flowchart LR
    A([🌐 URL]) --> B{🧭 Router}
    B --> C[🛡️ Guards]
    C --> D[📦 Resolver]
    D --> E([🏔️ Página])
    B -. sin coincidencia .-> F([🔍 404])
    style A fill:#3178C6,color:#fff
    style B fill:#8A2BE2,color:#fff
    style C fill:#DD0031,color:#fff
    style D fill:#E8590C,color:#fff
    style E fill:#2EA44F,color:#fff
    style F fill:#6E7781,color:#fff
```
 
## 🛠️ Tecnologías
 
| Tecnología | Uso |
|---|---|
| Angular 22 | Componentes standalone, signals, `@if` y `@for` |
| Angular Router | Rutas hijas, carga diferida, guards y resolvers |
| Signal Forms | Formularios y validación |
| `httpResource` | Carga de datos desde archivos JSON |
| Vitest | Pruebas |
 
## 🚀 Instalación
 
**Requisitos:** Node.js `^22.22.3`, `^24.15.0` o `^26.0.0`.
 
```bash
git clone https://github.com/ArantxaLeGon/Senderos.git
cd Senderos
npm install
npx ng serve
```
 
Abre http://localhost:4200
 
## ⌨️ Comandos
 
| Comando | Qué hace |
|---|---|
| `npx ng serve` | Inicia la app en local |
| `npx ng test --watch=false` | Ejecuta las pruebas |
| `npx ng build` | Compila en `dist/arena-u/browser` |
| `npx serve -s dist/arena-u/browser` | Prueba la versión compilada |
 
## 🧪 Pruebas y rendimiento
 
- **120 pruebas** en 32 archivos: rutas, guards, resolvers, formularios y servicios, incluido el error 500.
- **Paquete inicial:** 85,58 kB de transferencia.
 
## 🗺️ Rutas
 
| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/senderos` | Lista (`?dificultad=`, `?orden=`) |
| `/senderos/:id` | Detalle: `resumen`, `opiniones`, `mapa`, `fotos`, `planear` |
| `/regiones/:region` | Senderos de una región |
| `/refugios` | Lista de refugios |
| `/refugios/:id` | Detalle: `resumen`, `sendero` |
| `/favoritos` | Favoritos (si no hay, lleva a la lista con un aviso) |
| `/guia` | Guía de seguridad |
| `/acerca` | Acerca del club |
| `/contacto` | Contacto |
| `/login` | Acceso para guías |
| `/admin` | Panel de guías (requiere sesión) |
| `/mapa-3d` | Mapa 3D (solo con la beta activa) |
| `**` | Página no encontrada |
 
## 📁 Estructura
 
```
src/app/
├── admin/        zona de guías
├── componentes/  piezas reutilizables
├── datos/        datos de ejemplo para pruebas
├── guardas/      sesión, favoritos, beta y cambios sin guardar
├── modelos/      tipos de datos
├── paginas/      una carpeta por página
├── pruebas/      ayudas para las pruebas
├── resolvers/    cargan datos antes de mostrar la página
├── servicios/    estado y acceso a datos
└── utilidades/   funciones pequeñas
public/
├── datos/        archivos JSON
└── fotos/        imágenes de ejemplo
docs/             bitácora y capturas
```
 
## 📤 Publicación
 
> [!IMPORTANT]
> Es una aplicación de una sola página: el servidor debe devolver `index.html` en cualquier ruta.
 
## 📚 Documentación
 
La evidencia del taller está en la [bitácora](docs/BITACORA.md).
 
---
 
<div align="center">
 
Hecho con ❤️ y Angular 22
 
</div>
 
