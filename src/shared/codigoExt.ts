export function generarCodigoExt(consecutivo: number, existentes: string[]): string {
  const prefijo = `EXT${consecutivo}N`;
  const usados = existentes
    .filter((c) => c.startsWith(prefijo))
    .map((c) => Number(c.slice(prefijo.length)))
    .filter((n) => Number.isFinite(n));
  const siguiente = usados.length === 0 ? 1 : Math.max(...usados) + 1;
  return `${prefijo}${siguiente}`;
}
