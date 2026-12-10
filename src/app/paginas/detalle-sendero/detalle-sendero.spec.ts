import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { DetalleSendero } from './detalle-sendero';
import { SENDEROS } from '../../datos/senderos';

describe('DetalleSendero', () => {
  let component: DetalleSendero;
  let fixture: ComponentFixture<DetalleSendero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleSendero],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DetalleSendero);
    component = fixture.componentInstance;
    // El resolver entrega el sendero ya listo como input.
    fixture.componentRef.setInput('sendero', SENDEROS[2]);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('muestra el sendero que le entregó el resolver', () => {
    const texto = fixture.nativeElement.textContent;
    expect(texto).toContain('Cañon Viento');
    expect(texto).toContain('980 m de desnivel');
  });

  it('las pestañas usan enlaces relativos (sin barra inicial)', () => {
    const hrefs = Array.from(fixture.nativeElement.querySelectorAll('nav.pestanas a')).map((a) =>
      (a as HTMLElement).getAttribute('routerLink'),
    );
    expect(hrefs).toEqual(['resumen', 'opiniones', 'mapa', 'fotos', 'planear']);
  });

  it('«Volver a la lista» navega con el orden por distancia', () => {
    const navegar = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const botones = fixture.nativeElement.querySelectorAll('button');
    botones[1].click();
    expect(navegar).toHaveBeenCalledWith(['/senderos'], { queryParams: { orden: 'distancia' } });
  });
});
