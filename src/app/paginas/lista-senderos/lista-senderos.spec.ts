import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ListaSenderos } from './lista-senderos';
import { cargarDatos, HTTP_FALSO, URL_SENDEROS } from '../../pruebas/ayudas';

describe('ListaSenderos', () => {
  let component: ListaSenderos;
  let fixture: ComponentFixture<ListaSenderos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaSenderos],
      providers: [provideRouter([]), ...HTTP_FALSO],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaSenderos);
    component = fixture.componentInstance;
    // Sin whenStable(): la petición HTTP sigue pendiente hasta que la prueba la responda.
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('mientras llegan los datos dice «Cargando senderos…» (role=status)', async () => {
    TestBed.tick();
    const aviso = fixture.nativeElement.querySelector('[role="status"]');
    expect(aviso?.textContent).toContain('Cargando senderos');
    TestBed.inject(HttpTestingController).match(URL_SENDEROS).forEach((r) => r.flush([]));
  });

  it('con los datos listos muestra una tarjeta por sendero', async () => {
    await cargarDatos();
    expect(fixture.nativeElement.querySelectorAll('app-tarjeta-sendero').length).toBe(4);
  });

  it('si el servidor falla muestra un mensaje amable (role=alert)', async () => {
    TestBed.tick();
    TestBed.inject(HttpTestingController)
      .expectOne(URL_SENDEROS)
      .flush('caído', { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();
    const alerta = fixture.nativeElement.querySelector('[role="alert"]');
    expect(alerta?.textContent).toContain('No pudimos cargar los senderos');
    expect(fixture.nativeElement.querySelector('app-tarjeta-sendero')).toBeNull();
  });

  it('ordena por distancia sin mutar el catálogo', async () => {
    await cargarDatos();
    fixture.componentRef.setInput('orden', 'distancia');
    await fixture.whenStable();
    const nombres = Array.from(fixture.nativeElement.querySelectorAll('app-tarjeta-sendero h3')).map(
      (h) => (h as HTMLElement).textContent?.trim(),
    );
    expect(nombres[0]).toBe('Cascada Escondida');
    expect(nombres[nombres.length - 1]).toBe('Cañon Viento');
  });

  it('muestra el aviso cuando llega ?aviso=sin-favoritos', async () => {
    fixture.componentRef.setInput('aviso', 'sin-favoritos');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Guarda un sendero para ver tus favoritos');
  });
});
