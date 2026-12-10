import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Login } from './login';
import { Sesion } from '../../servicios/sesion/sesion';

describe('Login', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  it('«Entrar como guía» inicia la sesión y vuelve a donde iba', async () => {
    const navegar = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const fixture = TestBed.createComponent(Login);
    fixture.componentRef.setInput('volver', '/admin');
    await fixture.whenStable();

    fixture.nativeElement.querySelector('button').click();
    expect(TestBed.inject(Sesion).activa()).toBe(true);
    expect(navegar).toHaveBeenCalledWith('/admin');
  });

  it('sin ?volver va al panel por defecto', async () => {
    const navegar = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const fixture = TestBed.createComponent(Login);
    await fixture.whenStable();
    fixture.nativeElement.querySelector('button').click();
    expect(navegar).toHaveBeenCalledWith('/admin');
  });
});
