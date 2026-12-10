import { TestBed } from '@angular/core/testing';
import { GuiaSeguridad } from './guia-seguridad';

describe('GuiaSeguridad', () => {
  it('muestra los tres consejos: agua, clima y avisar la ruta', async () => {
    const fixture = TestBed.createComponent(GuiaSeguridad);
    await fixture.whenStable();
    const titulos = Array.from(fixture.nativeElement.querySelectorAll('h3')).map((h) =>
      (h as HTMLElement).textContent?.trim(),
    );
    expect(titulos).toEqual(['Lleva agua', 'Revisa el clima', 'Avisa tu ruta']);
  });
});
