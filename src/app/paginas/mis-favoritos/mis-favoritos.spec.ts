import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MisFavoritos } from './mis-favoritos';
import { Favoritos } from '../../servicios/favoritos/favoritos';
import { cargarDatos, HTTP_FALSO } from '../../pruebas/ayudas';

describe('MisFavoritos', () => {
  let component: MisFavoritos;
  let fixture: ComponentFixture<MisFavoritos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisFavoritos],
      providers: [provideRouter([]), ...HTTP_FALSO],
    }).compileComponents();

    fixture = TestBed.createComponent(MisFavoritos);
    component = fixture.componentInstance;
    // Sin whenStable(): la petición HTTP sigue pendiente hasta que la prueba la responda.
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('sin favoritos muestra el mensaje vacío', () => {
    expect(fixture.nativeElement.querySelector('.vacio')).toBeTruthy();
  });

  it('muestra las tarjetas de los senderos guardados', async () => {
    TestBed.inject(Favoritos).alternar('canon-viento');
    await cargarDatos();
    expect(fixture.nativeElement.querySelectorAll('app-tarjeta-sendero').length).toBe(1);
  });
});
