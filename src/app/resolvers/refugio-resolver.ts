import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { Refugio } from '../modelos/refugio';

export const refugioResolver: ResolveFn<Refugio> = (route) => {
  const http = inject(HttpClient);
  const router = inject(Router);
  const id = route.paramMap.get('id');
  return http.get<Refugio[]>('/datos/refugios.json').pipe(
    map((lista) => {
      const refugio = lista.find((r) => r.id === id);
      return refugio ?? new RedirectCommand(router.parseUrl('/no-encontrada'));
    }),
  );
};
