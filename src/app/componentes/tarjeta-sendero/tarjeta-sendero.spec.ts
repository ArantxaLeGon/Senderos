import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TarjetaSendero } from './tarjeta-sendero';
import { Sendero } from '../../modelos/sendero';

const SENDERO_DE_PRUEBA = {
  id: 'laguna-condor',
  nombre: 'Laguna del Cóndor',
  region: 'Páramo alto',
  distanciaKm: 14,
  dificultad: 'alta',
} as Sendero;

describe('TarjetaSendero', () => {
  let component: TarjetaSendero;
  let fixture: ComponentFixture<TarjetaSendero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaSendero],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaSendero);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('sendero', SENDERO_DE_PRUEBA);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('muestra el nombre del sendero', () => {
    expect(fixture.nativeElement.textContent).toContain('Laguna del Cóndor');
  });

  it('el nombre enlaza al detalle y la región a su página', () => {
    const enlaces = Array.from(fixture.nativeElement.querySelectorAll('a')) as HTMLAnchorElement[];
    expect(enlaces.map((a) => a.getAttribute('href'))).toEqual([
      '/senderos/laguna-condor',
      '/regiones/paramo-alto',
    ]);
  });

  it('emite el id al pulsar el botón', () => {
    let emitido = '';
    component.favorito.subscribe((id) => (emitido = id));
    fixture.nativeElement.querySelector('button').click();
    expect(emitido).toBe('laguna-condor');
  });
});
