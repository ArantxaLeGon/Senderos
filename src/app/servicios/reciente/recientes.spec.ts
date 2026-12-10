import { TestBed } from '@angular/core/testing';
import { Recientes } from './recientes';

describe('Recientes', () => {
  let service: Recientes;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Recientes);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('guarda los 3 últimos sin repetir', ()=>{
   
    const recientes = TestBed.inject(Recientes);
    ['a','b','c','a','d'].forEach((id) => 
    recientes.visitar(id));

    expect(recientes.lista()).toEqual(['d','a','c']);

  });

});
