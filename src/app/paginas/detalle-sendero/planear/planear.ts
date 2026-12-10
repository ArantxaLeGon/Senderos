import { Component, inject, input, signal } from '@angular/core';
import { FormField, FormRoot, email, form, max, min, required } from '@angular/forms/signals';
import { Salidas } from '../../../servicios/salidas/salidas';
import { ConCambios } from '../../../guardas/cambios-guard';

const VACIO = { responsable: '', correo: '', personas: 1 };

@Component({
  selector: 'app-planear',
  imports: [FormField, FormRoot],
  templateUrl: './planear.html',
  styleUrl: './planear.css',
})
export class Planear implements ConCambios {
  readonly id = input.required<string>();

  private readonly salidas = inject(Salidas);
  protected readonly enviado = signal(false);

  // El modelo es la fuente de verdad del formulario.
  protected readonly modelo = signal({ ...VACIO });
  protected readonly plan = form(
    this.modelo,
    (campo) => {
      required(campo.responsable, { message: 'Escribe quién organiza la salida' });
      required(campo.correo, { message: 'El correo es obligatorio' });
      email(campo.correo, { message: 'Ese correo no es válido' });
      min(campo.personas, 1, { message: 'Debe ir al menos 1 persona' });
      max(campo.personas, 12, { message: 'El grupo máximo es de 12 personas' });
    },
    {
      // Solo se ejecuta si el formulario es válido.
      submission: {
        action: async (f) => {
          this.salidas.agendar({ senderoId: this.id(), ...this.modelo() });
          this.enviado.set(true);
          f().reset({ ...VACIO });
        },
      },
    },
  );

  // dirty(): la persona cambió algo y aún no se agendó.
  tieneCambios(): boolean {
    return this.plan().dirty();
  }
}
