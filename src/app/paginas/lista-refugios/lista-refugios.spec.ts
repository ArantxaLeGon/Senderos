import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ListaRefugios } from './lista-refugios';
import { cargarDatos, HTTP_FALSO, URL_REFUGIOS } from '../../pruebas/ayudas';

describe('ListaRefugios', () => {
  let component: ListaRefugios;
  let fixture: ComponentFixture<ListaRefugios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaRefugios],
      providers: [provideRouter([]), ...HTTP_FALSO],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaRefugios);
    component = fixture.componentInstance;
    // Sin whenStable(): la petición HTTP sigue pendiente hasta que la prueba la responda.
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('pinta una tarjeta por refugio cuando llegan los datos', async () => {
    await cargarDatos();
    expect(fixture.nativeElement.querySelectorAll('app-tarjeta-refugio').length).toBe(6);
  });

  it('reservar suma a las reservas solicitadas', async () => {
    await cargarDatos();
    fixture.nativeElement.querySelector('app-tarjeta-refugio button').click();
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Reservas solicitadas: 1');
  });

  it('con error del servidor avisa con role=alert', async () => {
    TestBed.tick();
    TestBed.inject(HttpTestingController)
      .expectOne(URL_REFUGIOS)
      .flush('caído', { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toContain(
      'No pudimos cargar los refugios',
    );
  });
});
