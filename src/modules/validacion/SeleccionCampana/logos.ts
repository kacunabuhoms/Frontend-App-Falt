import logoFarmaciasDelAhorro from '../../../assets/logos/logoFarmaciasDelAhorro.svg';
import logoDairyQueen from '../../../assets/logos/logoDairyQueen.svg';
import logoFarmaciasYZA from '../../../assets/logos/logoFarmaciasYZA.svg';
import logoTimHortons from '../../../assets/logos/logoTimHortons.svg';
import logoFarmaciasBenavides from '../../../assets/logos/logoFarmaciasBenavides.svg';
import logoMiKiosko from '../../../assets/logos/logoMiKiosko.svg';

const LOGOS_POR_CLAVE: Record<string, string> = {
  FDA: logoFarmaciasDelAhorro,
  DQ: logoDairyQueen,
  YZA: logoFarmaciasYZA,
  TH: logoTimHortons,
  FAB: logoFarmaciasBenavides,
  MK: logoMiKiosko,
};

const COLORES_FALLBACK = ['#7C3AED', '#DC2626', '#059669', '#D97706', '#2563EB', '#DB2777', '#0891B2'];

export function getClienteLogo(clave: string): string | null {
  return LOGOS_POR_CLAVE[clave] ?? null;
}

export function getClienteIniciales(nombre: string): string {
  return nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(palabra => palabra[0].toUpperCase())
    .join('');
}

export function getClienteColor(clave: string): string {
  let hash = 0;
  for (let i = 0; i < clave.length; i++) {
    hash = clave.charCodeAt(i) + ((hash << 5) - hash);
  }
  return COLORES_FALLBACK[Math.abs(hash) % COLORES_FALLBACK.length];
}
