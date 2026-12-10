import { Component, computed, signal } from '@angular/core';
import {
  FormField,
  FormRoot,
  email,
  form,
  maxLength,
  minLength,
  required,
} from '@angular/forms/signals';
import { ConCambios } from '../../guardas/cambios-guard';

// Sin null en el modelo: los textos vacíos son ''.
const VACIO = { nombre: '', correo: '', mensaje: '' };

@Component({
  selector: 'app-contacto',
  imports: [FormField, FormRoot],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto implements ConCambios {
  protected readonly enviado = signal(false);

  protected readonly modelo = signal({ ...VACIO });
  protected readonly contacto = form(
    this.modelo,
    (campo) => {
      required(campo.nombre, { message: 'Escribe tu nombre' });
      required(campo.correo, { message: 'El correo es obligatorio' });
      email(campo.correo, { message: 'Ese correo no es válido' });
      required(campo.mensaje, { message: 'Cuéntanos qué quieres saber' });
      minLength(campo.mensaje, 20, { message: 'Cuéntanos un poco más (mínimo 20 caracteres)' });
      maxLength(campo.mensaje, 500, { message: 'El mensaje es muy largo (máximo 500 caracteres)' });
    },
    {
      submission: {
        action: async (f) => {
          this.enviado.set(true);
          f().reset({ ...VACIO });
        },
      },
    },
  );

  // El mensaje de éxito se oculta apenas la persona vuelve a escribir.
  protected readonly mostrarExito = computed(() => this.enviado() && !this.contacto().dirty());

  tieneCambios(): boolean {
    return this.contacto().dirty();
  }
}
