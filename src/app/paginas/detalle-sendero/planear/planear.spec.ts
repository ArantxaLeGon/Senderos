import { TestBed } from '@angular/core/testing';
import { Planear } from './planear';
import { Salidas } from '../../../servicios/salidas/salidas';

function escribir(campo: HTMLInputElement, valor: string): void {
  campo.value = valor;
  campo.dispatchEvent(new Event('input'));
}

describe('Planear', () => {
  async function crear() {
    const fixture = TestBed.createComponent(Planear);
    fixture.componentRef.setInput('id', 'canon-viento');
    await fixture.whenStable();
    return fixture;
  }

  it('sin escribir nada, enviar muestra los errores y no agenda nada', async () => {
    const fixture = await crear();
    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();
    const texto = fixture.nativeElement.textContent;
    expect(texto).toContain('Escribe quién organiza la salida');
    expect(texto).toContain('El correo es obligatorio');
    expect(TestBed.inject(Salidas).lista().length).toBe(0);
  });

  it('agenda la salida con datos válidos', async () => {
    const fixture = await crear();
    const [responsable, correo, personas] = fixture.nativeElement.querySelectorAll('input');
    escribir(responsable, 'Lucía');
    escribir(correo, 'lucia@club.test');
    escribir(personas, '4');
    await fixture.whenStable();
    expect(fixture.componentInstance.tieneCambios()).toBe(true);

    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();

    const agendada = TestBed.inject(Salidas).lista()[0];
    expect(agendada.personas).toBe(4);
    expect(agendada.senderoId).toBe('canon-viento');
    expect(fixture.componentInstance.tieneCambios()).toBe(false);
    expect(fixture.nativeElement.textContent).toContain('Salida agendada');
  });

  it('rechaza un grupo de más de 12 personas', async () => {
    const fixture = await crear();
    const [responsable, correo, personas] = fixture.nativeElement.querySelectorAll('input');
    escribir(responsable, 'Lucía');
    escribir(correo, 'lucia@club.test');
    escribir(personas, '20');
    personas.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('El grupo máximo es de 12 personas');
  });
});
