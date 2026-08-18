import { useEffect, useState } from 'react';
import { EmpleadoAcceso, RolFaltantesCodigo, getEmpleadosAcceso, mockLoginConCuenta, mockLoginSinAcceso } from '../../mocks/mockService';
import { useAuth } from '../../app/providers/AuthContext';

const etiquetaRol: Record<RolFaltantesCodigo, string> = {
  auxiliar: 'Auxiliar',
  admin: 'Admin',
  developer: 'Developer',
};

export function AccountPicker({ onSinAcceso }: { onSinAcceso: () => void }) {
  const [empleados, setEmpleados] = useState<EmpleadoAcceso[]>([]);
  const [entrando, setEntrando] = useState<number | 'sin_acceso' | null>(null);
  const { login } = useAuth();

  useEffect(() => {
    getEmpleadosAcceso().then(setEmpleados);
  }, []);

  const elegirCuenta = async (empleado: EmpleadoAcceso) => {
    setEntrando(empleado.id_empleado);
    const resultado = await mockLoginConCuenta(empleado.id_empleado);
    login(resultado);
  };

  const elegirSinAcceso = async () => {
    setEntrando('sin_acceso');
    try {
      await mockLoginSinAcceso();
    } catch {
      onSinAcceso();
    }
  };

  return (
    <div className="w-full max-w-sm">
      <div className="text-[10px] uppercase text-[#7C3AED] font-semibold mb-1">🧪 Modo prueba — elige una cuenta</div>
      <div className="text-[11px] text-[#64748B] mb-3">Sin OAuth real todavía. Esto simula el selector de cuenta de Google.</div>
      <div className="flex flex-col gap-1.5 max-h-[280px] overflow-y-auto">
        {empleados.map(e => (
          <button
            key={e.id_empleado}
            onClick={() => elegirCuenta(e)}
            disabled={entrando !== null}
            className="bg-white border border-[#E2E8F0] rounded-lg px-3 py-2 text-left flex items-center justify-between hover:bg-slate-50 disabled:opacity-60"
          >
            <div>
              <div className="text-[12px] font-semibold text-[#0F172A]">{e.nombre}</div>
              <div className="text-[10.5px] text-[#94A3B8]">{e.correo}</div>
            </div>
            <span className={`text-[10px] rounded-full px-2 py-0.5 ${e.rol_faltantes === 'developer' ? 'bg-[#EDE9FE] text-[#7C3AED]' : 'bg-slate-100 text-slate-600'}`}>
              {etiquetaRol[e.rol_faltantes]}
            </span>
          </button>
        ))}
        <button
          onClick={elegirSinAcceso}
          disabled={entrando !== null}
          className="border border-dashed border-[#CBD5E1] rounded-lg px-3 py-2 text-left text-[11.5px] text-[#64748B] hover:bg-slate-50 disabled:opacity-60"
        >
          🧪 Simular: correo sin acceso
        </button>
      </div>
    </div>
  );
}
