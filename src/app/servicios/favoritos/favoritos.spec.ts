import { TestBed } from '@angular/core/testing';
import { Favoritos } from './favoritos';

describe('Favoritos', () => {
  let service: Favoritos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Favoritos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });


  it('agregar y quitar un sendero',()=>{
    const favoritos = TestBed.inject(Favoritos);

    favoritos.alternar('laguna-condor');
    expect(favoritos.total()).toBe(1);
    favoritos.alternar('laguna-condor');
    expect(favoritos.esFavorito('laguna-condor')).toBe(false);
  });

});
