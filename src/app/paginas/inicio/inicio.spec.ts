import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Inicio } from './inicio';
import { cargarDatos, HTTP_FALSO } from '../../pruebas/ayudas';

describe('Inicio', () => {
  let component: Inicio;
  let fixture: ComponentFixture<Inicio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inicio],
      providers: [provideRouter([]), ...HTTP_FALSO],
    }).compileComponents();

    fixture = TestBed.createComponent(Inicio);
    component = fixture.componentInstance;
    // Sin whenStable(): la petición HTTP sigue pendiente hasta que la prueba la responda.
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('muestra dos senderos destacados cuando llegan los datos', async () => {
    await cargarDatos();
    expect(fixture.nativeElement.querySelectorAll('app-tarjeta-sendero').length).toBe(2);
  });

  it('la mochila agrega objetos y marca los que ya están listos', async () => {
    await cargarDatos();
    const texto = () => fixture.nativeElement.textContent;
    expect(texto()).toContain('Te faltan 0 objetos');

    const [agua] = fixture.nativeElement.querySelectorAll('.acciones button');
    agua.click();
    await fixture.whenStable();
    expect(texto()).toContain('Te faltan 1 objetos');

    fixture.nativeElement.querySelector('.marcar').click();
    await fixture.whenStable();
    expect(texto()).toContain('Te faltan 0 objetos');
  });
});
