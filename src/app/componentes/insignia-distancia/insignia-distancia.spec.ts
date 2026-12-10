import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InsigniaDistancia } from './insignia-distancia';

describe('InsigniaDistancia', () => {
  let component: InsigniaDistancia;
  let fixture: ComponentFixture<InsigniaDistancia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsigniaDistancia],
    }).compileComponents();

    fixture = TestBed.createComponent(InsigniaDistancia);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('km', 5);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('marca 14km como larga', async () => {
    fixture.componentRef.setInput('km', 14);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Larga · 14 km');
  });
});