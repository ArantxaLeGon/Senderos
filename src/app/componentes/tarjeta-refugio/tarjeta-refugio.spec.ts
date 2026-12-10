import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TarjetaRefugio } from './tarjeta-refugio';
import { Refugio } from '../../modelos/refugio';

const REFUGIO_DE_PRUEBA = {
  id: 'helechos',
  nombre: 'Refugio Los Helechos',
  capacidad: 12,
  tieneAgua: true,
  servicio: ['cocina', 'baño'],
} as Refugio;

describe('TarjetaRefugio', () => {
  let component: TarjetaRefugio;
  let fixture: ComponentFixture<TarjetaRefugio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaRefugio],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaRefugio);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('refugio', REFUGIO_DE_PRUEBA);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Refugio Los Helechos tiene cocina y baño', () => {
    const texto = fixture.nativeElement.textContent;
    expect(texto).toContain('Refugio Los Helechos');
    expect(texto).toContain('Cocina');
    expect(texto).toContain('Baño');
  });

  it('el nombre enlaza al detalle del refugio', () => {
    const enlace = fixture.nativeElement.querySelector('h3 a') as HTMLAnchorElement;
    expect(enlace.getAttribute('href')).toBe('/refugios/helechos');
  });

  it('al pulsar Reservar emite el id', () => {
    let emitido = '';
    component.reservar.subscribe((id) => (emitido = id));
    fixture.nativeElement.querySelector('button').click();
    expect(emitido).toBe('helechos');
  });
});