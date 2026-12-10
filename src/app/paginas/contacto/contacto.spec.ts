import { TestBed } from '@angular/core/testing';
import { Contacto } from './contacto';

function escribir(campo: HTMLInputElement | HTMLTextAreaElement, valor: string): void {
  campo.value = valor;
  campo.dispatchEvent(new Event('input'));
  campo.dispatchEvent(new Event('blur'));
}

describe('Contacto', () => {
  async function crear() {
    const fixture = TestBed.createComponent(Contacto);
    await fixture.whenStable();
    return fixture;
  }

  it('tiene tres campos con etiqueta', async () => {
    const fixture = await crear();
    const etiquetas = Array.from(fixture.nativeElement.querySelectorAll('label')) as HTMLElement[];
    expect(etiquetas.map((l) => l.textContent?.trim().split('\n')[0].trim())).toEqual([
      'Nombre',
      'Correo',
      'Mensaje',
    ]);
  });

  it('el formulario inválido muestra un error claro por campo y no envía', async () => {
    const fixture = await crear();
    const [nombre, correo] = fixture.nativeElement.querySelectorAll('input');
    const mensaje = fixture.nativeElement.querySelector('textarea');
    escribir(nombre, '');
    escribir(correo, 'no-es-un-correo');
    escribir(mensaje, 'Muy corto');
    await fixture.whenStable();
    fixture.nativeElement.querySelector('button[type="submit"]').click();
    await fixture.whenStable();

    const texto = fixture.nativeElement.textContent;
    expect(texto).toContain('Escribe tu nombre');
    expect(texto).toContain('Ese correo no es válido');
    expect(texto).toContain('mínimo 20 caracteres');
    expect(texto).not.toContain('Recibimos tu mensaje');
  });

  it('no regaña antes de que la persona escriba', async () => {
    const fixture = await crear();
    expect(fixture.nativeElement.querySelector('.error')).toBeNull();
  });

  it('con datos válidos muestra el éxito y ya no hay cambios pendientes', async () => {
    const fixture = await crear();
    const [nombre, correo] = fixture.nativeElement.querySelectorAll('input');
    escribir(nombre, 'Ana');
    escribir(correo, 'ana@club.test');
    escribir(fixture.nativeElement.querySelector('textarea'), 'Quiero unirme al club de montaña');
    await fixture.whenStable();
    expect(fixture.componentInstance.tieneCambios()).toBe(true);

    fixture.nativeElement.querySelector('button[type="submit"]').click();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Recibimos tu mensaje');
    expect(fixture.componentInstance.tieneCambios()).toBe(false);
  });

  it('rechaza un mensaje de más de 500 caracteres', async () => {
    const fixture = await crear();
    escribir(fixture.nativeElement.querySelector('textarea'), 'a'.repeat(501));
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('máximo 500 caracteres');
  });
});
