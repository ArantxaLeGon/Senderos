import { TestBed } from '@angular/core/testing';
import { Config } from './config';

describe('Config', () => {
  it('la función beta empieza apagada y se puede activar', () => {
    const config = TestBed.inject(Config);
    expect(config.beta()).toBe(false);
    config.activarBeta();
    expect(config.beta()).toBe(true);
    config.desactivarBeta();
    expect(config.beta()).toBe(false);
  });
});
