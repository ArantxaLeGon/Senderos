import { TestBed } from '@angular/core/testing';
import { NuevaOpinion } from './nueva-opinion';

function escribir(campo: HTMLInputElement | HTMLTextAreaElement, valor: string): void {
  campo.value = valor;
  campo.dispatchEvent(new Event('input'));
}

describe('NuevaOpinion', () => {
  async function crear() {
    const fixture = TestBed.createComponent(NuevaOpinion);
    await fixture.whenStable();
    return fixture;
  }

  it('avisa si la opinión es muy corta', async () => {
    const fixture = await crear();
    const texto = fixture.nativeElement.querySelector('textarea');
    texto.value = 'Bonito';
    texto.dispatchEvent(new Event('input'));
    texto.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Usa al menos 10 caracteres');
  });

  it('no muestra errores antes de tocar los campos', async () => {
    const fixture = await crear();
    expect(fixture.nativeElement.querySelector('.error')).toBeNull();
  });

  it('el botón está desactivado mientras el formulario sea inválido', async () => {
    const fixture = await crear();
    const boton = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(boton.disabled).toBe(true);

    const [autor, estrellas] = fixture.nativeElement.querySelectorAll('input');
    escribir(autor, 'Lucía');
    escribir(fixture.nativeElement.querySelector('textarea'), 'Un camino precioso y bien marcado');
    escribir(estrellas, '5');
    await fixture.whenStable();
    expect(boton.disabled).toBe(false);
  });

  it('emite la opinión y deja el formulario limpio', async () => {
    const fixture = await crear();
    let emitida: { autor: string; texto: string; estrellas: number } | undefined;
    fixture.componentInstance.publicada.subscribe((o) => (emitida = o));

    const [autor, estrellas] = fixture.nativeElement.querySelectorAll('input');
    escribir(autor, 'Lucía');
    escribir(fixture.nativeElement.querySelector('textarea'), 'Un camino precioso y bien marcado');
    escribir(estrellas, '4');
    await fixture.whenStable();
    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();

    expect(emitida).toEqual({ autor: 'Lucía', texto: 'Un camino precioso y bien marcado', estrellas: 4 });
    expect(fixture.nativeElement.querySelector('input').value).toBe('');
  });
});
