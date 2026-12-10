import { TestBed } from '@angular/core/testing';
import { ApplicationRef } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { Favoritos } from './servicios/favoritos/favoritos';
import { Sesion } from './servicios/sesion/sesion';
import { Config } from './servicios/config/config';
import { HTTP_FALSO, responderDatos } from './pruebas/ayudas';

describe('Rutas de Senderos', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        ...HTTP_FALSO,
      ],
    });
  });

  // Navega y va respondiendo el HTTP falso mientras el router espera a los resolvers.
  async function ir(url: string) {
    const harness = await RouterTestingHarness.create();
    let lista = false;
    const navegacion = harness.navigateByUrl(url).finally(() => (lista = true));
    while (!lista) {
      await new Promise((r) => setTimeout(r));
      responderDatos();
    }
    await navegacion;
    TestBed.tick();
    responderDatos();
    await TestBed.inject(ApplicationRef).whenStable();
    return harness;
  }

  const titulo = () => TestBed.inject(Title).getTitle();
  const url = () => TestBed.inject(Router).url;

  describe('Nivel 5 · el mapa de la app', () => {
    it('/inicio redirige a la portada', async () => {
      await ir('/inicio');
      expect(url()).toBe('/');
    });

    it('/ayuda redirige a la guía de seguridad', async () => {
      await ir('/ayuda');
      expect(url()).toBe('/guia');
      expect(titulo()).toBe('Guía de seguridad');
    });

    it('/club redirige a «Acerca del club»', async () => {
      await ir('/club');
      expect(url()).toBe('/acerca');
    });

    it('una dirección desconocida cae en la 404 de la app y muestra lo que se escribió', async () => {
      const harness = await ir('/xyz');
      expect(titulo()).toBe('Página no encontrada');
      expect(harness.routeNativeElement?.textContent).toContain('/xyz');
      expect(harness.routeNativeElement?.querySelector('a[href="/guia"]')).toBeTruthy();
    });

    it('«/Senderos» con mayúscula no coincide con «senderos»', async () => {
      await ir('/Senderos');
      expect(titulo()).toBe('Página no encontrada');
    });
  });

  describe('Nivel 6 · parámetros y consulta', () => {
    it('/regiones/valle-verde muestra los dos senderos de esa región', async () => {
      const harness = await ir('/regiones/valle-verde');
      expect(harness.routeNativeElement?.querySelectorAll('app-tarjeta-sendero').length).toBe(2);
    });

    it('/regiones/luna avisa que no hay senderos', async () => {
      const harness = await ir('/regiones/luna');
      expect(harness.routeNativeElement?.textContent).toContain('No conocemos senderos');
    });

    it('/senderos?orden=distancia pone primero la Cascada Escondida', async () => {
      const harness = await ir('/senderos?orden=distancia');
      const primera = harness.routeNativeElement?.querySelector('app-tarjeta-sendero h3');
      expect(primera?.textContent).toContain('Cascada Escondida');
    });

    it('el orden se combina con el filtro de dificultad', async () => {
      const harness = await ir('/senderos?dificultad=media&orden=distancia');
      const nombres = Array.from(
        harness.routeNativeElement?.querySelectorAll('app-tarjeta-sendero h3') ?? [],
      ).map((h) => h.textContent?.trim());
      expect(nombres).toEqual(['Mirador de Niebla', 'Laguna del Cóndor']);
    });
  });

  describe('Nivel 7 · hijas y carga diferida', () => {
    it('elige la pestaña por defecto', async () => {
      await ir('/senderos/canon-viento');
      expect(url()).toBe('/senderos/canon-viento/resumen');
    });

    it('carga las opiniones de forma diferida y recibe el id del padre', async () => {
      const harness = await ir('/senderos/canon-viento/opiniones');
      const texto = harness.routeNativeElement?.textContent ?? '';
      expect(texto).toContain('Opiniones sobre «canon-viento»');
      expect(texto).toContain('Caminante 1');
    });

    it('la pestaña Mapa (diferida) usa el sendero del padre', async () => {
      const harness = await ir('/senderos/canon-viento/mapa');
      expect(harness.routeNativeElement?.textContent).toContain('Mapa de Cañon Viento');
    });

    it('la pestaña Fotos pone su título y muestra tres imágenes con alt', async () => {
      const harness = await ir('/senderos/laguna-condor/fotos');
      expect(titulo()).toBe('Fotos del sendero');
      const imagenes = Array.from(harness.routeNativeElement?.querySelectorAll('img') ?? []);
      expect(imagenes.length).toBe(3);
      expect(imagenes.every((i) => (i.getAttribute('alt') ?? '').length > 0)).toBe(true);
    });
  });

  describe('Nivel 8 · guards', () => {
    it('/admin sin sesión manda a /login con la ruta a la que volver', async () => {
      await ir('/admin');
      expect(url()).toBe('/login?volver=%2Fadmin');
    });

    it('con sesión activa, /admin muestra el panel de guías', async () => {
      TestBed.inject(Sesion).iniciar('Lucía');
      const harness = await ir('/admin');
      expect(url()).toBe('/admin');
      expect(titulo()).toBe('Panel de guías');
      expect(harness.routeNativeElement?.textContent).toContain('Hola, Lucía');
    });

    it('en el login, «Entrar como guía» vuelve a donde iba', async () => {
      const harness = await ir('/admin');
      harness.routeNativeElement?.querySelector('button')?.click();
      await new Promise((r) => setTimeout(r));
      await TestBed.inject(ApplicationRef).whenStable();
      expect(url()).toBe('/admin');
    });

    it('sin favoritos, /favoritos redirige a la lista con aviso', async () => {
      const harness = await ir('/favoritos');
      expect(url()).toBe('/senderos?aviso=sin-favoritos');
      expect(harness.routeNativeElement?.textContent).toContain(
        'Guarda un sendero para ver tus favoritos',
      );
    });

    it('con un favorito guardado, /favoritos pone su título', async () => {
      TestBed.inject(Favoritos).alternar('laguna-condor');
      await ir('/favoritos');
      expect(titulo()).toBe('Mis favoritos');
    });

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
  });

  describe('Nivel 9 · datos antes de pintar', () => {
    it('redirige a no-encontrada si el sendero no existe', async () => {
      const harness = await ir('/senderos/volcan-perdido');
      expect(url()).toBe('/no-encontrada');
      expect(harness.routeNativeElement?.textContent).toContain('no existe');
    });

    it('el resumen muestra los refugios cercanos que llegan por HTTP', async () => {
      const harness = await ir('/senderos/laguna-condor/resumen');
      const texto = harness.routeNativeElement?.textContent ?? '';
      expect(texto).toContain('Refugio El Frailejón');
      expect(texto).toContain('Refugio Mirada del Cóndor');
    });
  });

  describe('Reto final · refugios', () => {
    it('/refugios/:id resuelve el refugio y elige la pestaña Resumen', async () => {
      const harness = await ir('/refugios/refugio-frailejon');
      expect(url()).toBe('/refugios/refugio-frailejon/resumen');
      expect(harness.routeNativeElement?.textContent).toContain('Refugio El Frailejón');
    });

    it('la pestaña Sendero (diferida) muestra el sendero del refugio', async () => {
      const harness = await ir('/refugios/refugio-rafaga/sendero');
      expect(titulo()).toBe('Sendero del refugio');
      expect(harness.routeNativeElement?.textContent).toContain('Cañon Viento');
    });

    it('un refugio que no existe redirige a no-encontrada', async () => {
      await ir('/refugios/no-existe');
      expect(url()).toBe('/no-encontrada');
    });
  });

  // Un arnés por prueba: cada ruta con su propio it.
  it.each([
    ['/', 'Senderos · Inicio'],
    ['/senderos', 'Todos los senderos'],
    ['/refugios', 'Todos los refugios'],
    ['/acerca', 'Acerca del Club'],
    ['/guia', 'Guía de seguridad'],
    ['/contacto', 'Contacto'],
    ['/login', 'Acceso para guías'],
  ])('pone el título de %s', async (direccion, esperado) => {
    await ir(direccion);
    expect(titulo()).toBe(esperado);
  });
});
