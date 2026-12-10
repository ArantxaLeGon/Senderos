import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PorRegion } from './por-region';
import { cargarDatos, HTTP_FALSO } from '../../pruebas/ayudas';

describe('PorRegion', () => {
  let fixture: ComponentFixture<PorRegion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PorRegion],
      providers: [provideRouter([]), ...HTTP_FALSO],
    }).compileComponents();

    fixture = TestBed.createComponent(PorRegion);
  });

  it('«valle-verde» muestra Cascada y Mirador', async () => {
    fixture.componentRef.setInput('region', 'valle-verde');
    await cargarDatos();
    const nombres = Array.from(fixture.nativeElement.querySelectorAll('app-tarjeta-sendero h3')).map(
      (h) => (h as HTMLElement).textContent?.trim(),
    );
    expect(nombres).toEqual(['Cascada Escondida', 'Mirador de Niebla']);
  });

  it('una región con tilde («Páramo alto») se encuentra como paramo-alto', async () => {
    fixture.componentRef.setInput('region', 'paramo-alto');
    await cargarDatos();
    expect(fixture.nativeElement.querySelectorAll('app-tarjeta-sendero').length).toBe(1);
  });

  it('una región desconocida muestra un mensaje', async () => {
    fixture.componentRef.setInput('region', 'luna');
    await cargarDatos();
    expect(fixture.nativeElement.textContent).toContain('No conocemos senderos en esa región');
  });
});
