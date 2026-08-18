import { describe, it, expect } from 'vitest';
import { generarCodigoExt } from '../src/shared/codigoExt';

describe('generarCodigoExt', () => {
  it('numera desde 1 cuando no hay extras previos', () => {
    expect(generarCodigoExt(1827, [])).toBe('EXT1827N1');
  });

  it('continúa la numeración a partir de los códigos existentes', () => {
    expect(generarCodigoExt(1827, ['EXT1827N1', 'EXT1827N2'])).toBe('EXT1827N3');
  });

  it('ignora códigos de otro consecutivo', () => {
    expect(generarCodigoExt(1827, ['EXT999N1', 'EXT999N2'])).toBe('EXT1827N1');
  });
});
