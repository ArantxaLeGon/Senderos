import { TestBed } from '@angular/core/testing';
import { Salidas } from './salidas';

describe('Salidas', () => {
  it('agendar suma salidas sin mutar la lista anterior', () => {
    const salidas = TestBed.inject(Salidas);
    const antes = salidas.lista();
    salidas.agendar({ senderoId: 'canon-viento', responsable: 'Lucía', correo: 'l@club.test', personas: 4 });
    expect(salidas.lista().length).toBe(1);
    expect(antes.length).toBe(0);
  });
});
