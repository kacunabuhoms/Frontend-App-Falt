import { useState } from 'react';

export function LoginButton({ onIniciando }: { onIniciando: () => void }) {
  const [cargando, setCargando] = useState(false);

  const handleClick = () => {
    setCargando(true);
    setTimeout(onIniciando, 600);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="text-[13px] font-semibold text-[#0F172A]">Bienvenido</div>
      <button
        onClick={handleClick}
        disabled={cargando}
        className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-2.5 text-[13px] font-medium text-[#0F172A] flex items-center gap-2 hover:bg-slate-50 disabled:opacity-60"
      >
        {cargando ? 'Conectando...' : 'Iniciar sesión con Google'}
      </button>
    </div>
  );
}
