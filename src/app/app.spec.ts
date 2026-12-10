import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { HTTP_FALSO } from './pruebas/ayudas';
import { Favoritos } from './servicios/favoritos/favoritos';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), ...HTTP_FALSO],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('muestra el título Senderos en la cabecera', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Senderos');
  });

  it('debe mostrar el nombre del club en el footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const footer = fixture.nativeElement.querySelector('footer');
    expect(footer).toBeTruthy();
    expect(footer.textContent).toContain('Club de Montaña Cumbre');
    expect(footer.textContent).toContain('2026');
  });

  it('muestra el título y un menú con 8 enlaces', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;

    expect(html.querySelector('h1')?.textContent).toContain('Senderos');
    expect(html.querySelectorAll('nav a').length).toBe(8);
  });

  it('el enlace de Favoritos cuenta los senderos guardados', async () => {
    const fixture = TestBed.createComponent(App);
    TestBed.inject(Favoritos).alternar('laguna-condor');
    await fixture.whenStable();
    const enlace = fixture.nativeElement.querySelector('a[href="/favoritos"]') as HTMLElement;
    expect(enlace.textContent).toContain('Favoritos (1)');
  });

  it('no repite la portada fuera del router-outlet', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('app-inicio')).toBeNull();
  });
});
