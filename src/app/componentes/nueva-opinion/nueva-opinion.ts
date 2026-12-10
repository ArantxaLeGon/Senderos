import { Component, output, signal } from '@angular/core';
import { FormField, FormRoot, form, max, min, minLength, required } from '@angular/forms/signals';

// Textos vacíos con '' (nunca null) y un número para las estrellas.
const VACIA = { autor: '', texto: '', estrellas: 5 };

@Component({
  selector: 'app-nueva-opinion',
  imports: [FormField, FormRoot],
  templateUrl: './nueva-opinion.html',
  styleUrl: './nueva-opinion.css',
})
export class NuevaOpinion {
  // El padre decide qué hacer con la opinión: este componente solo la entrega.
  readonly publicada = output<typeof VACIA>();

  protected readonly modelo = signal({ ...VACIA });
  protected readonly opinion = form(
    this.modelo,
    (campo) => {
      required(campo.autor, { message: 'Escribe tu nombre' });
      required(campo.texto, { message: 'Cuéntanos algo del sendero' });
      minLength(campo.texto, 10, { message: 'Usa al menos 10 caracteres' });
      min(campo.estrellas, 1, { message: 'Mínimo 1 estrella' });
      max(campo.estrellas, 5, { message: 'Máximo 5 estrellas' });
    },
    {
      submission: {
        action: async (f) => {
          this.publicada.emit({ ...this.modelo() });
          f().reset({ ...VACIA });
        },
      },
    },
  );
}
