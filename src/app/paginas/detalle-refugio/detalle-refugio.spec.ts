import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DetalleRefugio } from './detalle-refugio';
import { REFUGIOS } from '../../datos/refugio';
import { Recientes } from '../../servicios/reciente/recientes';

describe('DetalleRefugio', () => {
  let component: DetalleRefugio;
  let fixture: ComponentFixture<DetalleRefugio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleRefugio],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DetalleRefugio);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('refugio', REFUGIOS[0]);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('muestra el refugio que entregó el resolver', () => {
    expect(fixture.nativeElement.textContent).toContain('Refugio El Frailejón');
  });

  it('al abrirlo queda registrado en los recientes', () => {
    expect(TestBed.inject(Recientes).lista()).toEqual(['refugio-frailejon']);
  });
});
