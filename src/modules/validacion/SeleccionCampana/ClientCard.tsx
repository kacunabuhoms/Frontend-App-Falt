import { motion } from 'motion/react';
import { getClienteLogo, getClienteIniciales, getClienteColor } from './logos';

export interface ClientCardProps {
  clave: string;
  nombre: string;
  size: 'lg' | 'sm';
  selected: boolean;
  onClick: () => void;
}

export function ClientCard({ clave, nombre, size, selected, onClick }: ClientCardProps) {
  const logo = getClienteLogo(clave);
  const isLg = size === 'lg';

  return (
    <motion.button
      layoutId={`client-${clave}`}
      onClick={onClick}
      className={`bg-surface-subtle rounded-lg border flex flex-col items-center justify-center gap-2 transition-colors ${
        selected ? 'border-brand shadow-sm' : 'border-border hover:border-brand/50'
      } ${isLg ? 'p-6' : 'p-2'}`}
    >
      <div
        className={`flex items-center justify-center ${isLg ? 'w-20 h-20' : 'w-10 h-10'}`}
      >
        {logo ? (
          <img src={logo} alt={nombre} className="w-full h-full object-contain" />
        ) : (
          <div
            className="w-full h-full rounded-full flex items-center justify-center text-white font-semibold"
            style={{ backgroundColor: getClienteColor(clave) }}
          >
            {getClienteIniciales(nombre)}
          </div>
        )}
      </div>
      {isLg && (
        <span className="text-[13px] font-medium text-text-primary text-center">{nombre}</span>
      )}
    </motion.button>
  );
}
