import { useEffect, useState } from 'react';
import { EmpleadoAcceso, RolFaltantesCodigo, getEmpleadosAcceso, updateRolEmpleado } from '../../../mocks/mockService';

const badgeClaseFuncional: Record<EmpleadoAcceso['rol_funcional_nexus'], string> = {
  sac: 'bg-surface text-text-secondary',
  dymc: 'bg-brand/10 text-brand',
};

export function EmpleadosTab() {
  const [empleados, setEmpleados] = useState<EmpleadoAcceso[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<number | null>(null);

  useEffect(() => {
    getEmpleadosAcceso().then(data => {
      setEmpleados(data);
      setLoading(false);
    });
  }, []);

  const handleChangeRol = async (idEmpleado: number, rol: RolFaltantesCodigo) => {
    setSavingId(idEmpleado);
    await updateRolEmpleado(idEmpleado, rol);
    setEmpleados(prev => prev.map(e => e.id_empleado === idEmpleado ? { ...e, rol_faltantes: rol } : e));
    setSavingId(null);
  };

  if (loading) {
    return <div className="text-text-muted text-sm">Cargando empleados...</div>;
  }

  return (
    <div className="bg-surface-subtle rounded-lg border border-border overflow-hidden">
      <table className="w-full text-[13px]">
        <thead>
          <tr className="bg-sidebar text-[#94A3B8] text-left">
            <th className="px-4 py-2.5 font-medium">Empleado</th>
            <th className="px-4 py-2.5 font-medium">Correo</th>
            <th className="px-4 py-2.5 font-medium">Rol funcional (Nexus)</th>
            <th className="px-4 py-2.5 font-medium">Rol en Faltantes</th>
          </tr>
        </thead>
        <tbody>
          {empleados.map(e => (
            <tr key={e.id_empleado} className="border-t border-border">
              <td className="px-4 py-2.5 text-text-primary">{e.nombre}</td>
              <td className="px-4 py-2.5 text-text-secondary">{e.correo}</td>
              <td className="px-4 py-2.5">
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${badgeClaseFuncional[e.rol_funcional_nexus]}`}>
                  {e.rol_funcional_nexus}
                </span>
              </td>
              <td className="px-4 py-2.5">
                {e.rol_funcional_nexus === 'dymc' ? (
                  <span className="text-text-secondary text-[12px]">Developer (automático)</span>
                ) : (
                  <select
                    value={e.rol_faltantes}
                    disabled={savingId === e.id_empleado}
                    onChange={ev => handleChangeRol(e.id_empleado, ev.target.value as RolFaltantesCodigo)}
                    className="border border-border rounded-md px-2 py-1 text-[12px] bg-surface-subtle text-text-primary disabled:opacity-50"
                  >
                    <option value="auxiliar">Auxiliar</option>
                    <option value="admin">Admin</option>
                  </select>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
