import { TestBed } from '@angular/core/testing';
import { Mapa3d } from './mapa-3d';

describe('Mapa3d', () => {
  it('avisa que es una función beta', async () => {
    const fixture = TestBed.createComponent(Mapa3d);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Mapa 3D (beta)');
  });
});
