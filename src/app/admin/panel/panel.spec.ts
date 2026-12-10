import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Panel } from './panel';
import { Sesion } from '../../servicios/sesion/sesion';
import { Config } from '../../servicios/config/config';

describe('Panel', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  it('saluda al guía y permite activar la función beta', async () => {
    TestBed.inject(Sesion).iniciar('Lucía');
    const fixture = TestBed.createComponent(Panel);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Hola, Lucía');

    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();
    expect(TestBed.inject(Config).beta()).toBe(true);
    expect(fixture.nativeElement.querySelector('a[href="/mapa-3d"]')).toBeTruthy();
  });

  it('cerrar sesión limpia la sesión y vuelve al inicio', async () => {
    const navegar = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    TestBed.inject(Sesion).iniciar('Lucía');
    const fixture = TestBed.createComponent(Panel);
    await fixture.whenStable();
    fixture.nativeElement.querySelector('.salir').click();
    expect(TestBed.inject(Sesion).activa()).toBe(false);
    expect(navegar).toHaveBeenCalledWith('/');
  });
});
