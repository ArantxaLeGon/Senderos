/** «Páramo alto» → «paramo-alto»: sin tildes, en minúsculas y con guiones. */
export function aSlug(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replaceAll(' ', '-');
}
