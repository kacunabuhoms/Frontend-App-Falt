export interface TemaPreset {
  id: string;
  nombre: string;
  grupo: string;
  modo: 'claro' | 'oscuro';
  swatch: string;
}

export const temasDisponibles: TemaPreset[] = [
  { id: 'claro', nombre: 'Claro', grupo: 'neutro', modo: 'claro', swatch: '#7C3AED' },
  { id: 'oscuro', nombre: 'Oscuro', grupo: 'neutro', modo: 'oscuro', swatch: '#A78BFA' },
  { id: 'azul-claro', nombre: 'Azul', grupo: 'azul', modo: 'claro', swatch: '#2563EB' },
  { id: 'azul-oscuro', nombre: 'Azul oscuro', grupo: 'azul', modo: 'oscuro', swatch: '#60A5FA' },
  { id: 'verde-claro', nombre: 'Verde', grupo: 'verde', modo: 'claro', swatch: '#16A34A' },
  { id: 'verde-oscuro', nombre: 'Verde oscuro', grupo: 'verde', modo: 'oscuro', swatch: '#4ADE80' },
  { id: 'morado-claro', nombre: 'Morado', grupo: 'morado', modo: 'claro', swatch: '#9333EA' },
  { id: 'morado-oscuro', nombre: 'Morado oscuro', grupo: 'morado', modo: 'oscuro', swatch: '#C084FC' },
  { id: 'naranja-claro', nombre: 'Naranja', grupo: 'naranja', modo: 'claro', swatch: '#EA580C' },
  { id: 'naranja-oscuro', nombre: 'Naranja oscuro', grupo: 'naranja', modo: 'oscuro', swatch: '#FB923C' },
  { id: 'rojo-claro', nombre: 'Rojo', grupo: 'rojo', modo: 'claro', swatch: '#9F1239' },
  { id: 'rojo-oscuro', nombre: 'Rojo oscuro', grupo: 'rojo', modo: 'oscuro', swatch: '#FB7185' },
  { id: 'rosado-claro', nombre: 'Rosado', grupo: 'rosado', modo: 'claro', swatch: '#DB2777' },
  { id: 'rosado-oscuro', nombre: 'Rosado oscuro', grupo: 'rosado', modo: 'oscuro', swatch: '#F472B6' },
];
