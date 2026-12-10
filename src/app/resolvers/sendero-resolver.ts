import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { Sendero } from '../modelos/sendero';

// Los datos llegan ANTES de crear la página: si el id no existe, el detalle nunca se pinta.
export const senderoResolver: ResolveFn<Sendero> = (route) => {
  const http = inject(HttpClient);
  const router = inject(Router);
  const id = route.paramMap.get('id');
  return http.get<Sendero[]>('/datos/senderos.json').pipe(
    map((lista) => {
      const sendero = lista.find((s) => s.id === id);
      return sendero ?? new RedirectCommand(router.parseUrl('/no-encontrada'));
    }),
  );
};
