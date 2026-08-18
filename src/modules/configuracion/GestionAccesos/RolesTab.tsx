import { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import {
  RolFaltantesCodigo, PermisoNav,
  updateRolPermisos, getPermisosCatalogo,
} from '../../../mocks/mockService';
import { useAccess } from '../../../app/providers/AccessContext';

export function RolesTab() {
  const { rolPrueba, roles, refreshRoles } = useAccess();
  const [permisos, setPermisos] = useState<PermisoNav[]>([]);
  const [rolSeleccionado, setRolSeleccionado] = useState<RolFaltantesCodigo>('admin');

  useEffect(() => {
    getPermisosCatalogo().then(setPermisos);
  }, []);

  const rol = roles.find(r => r.codigo === rolSeleccionado);
  const puedeEditarEsteRol = rolSeleccionado !== 'developer' || rolPrueba === 'developer';

  const handleTogglePermiso = async (codigoPermiso: string) => {
    if (!rol) return;
    const yaLoTiene = rol.permisos.includes(codigoPermiso);
    const nuevosPermisos = yaLoTiene
      ? rol.permisos.filter(p => p !== codigoPermiso)
      : [...rol.permisos, codigoPermiso];
    await updateRolPermisos(rolSeleccionado, nuevosPermisos);
    await refreshRoles();
  };

  return (
    <div className="flex gap-4">
      <div className="w-[140px] flex flex-col gap-1.5 flex-shrink-0">
        {roles.map(r => (
          <button
            key={r.codigo}
            onClick={() => setRolSeleccionado(r.codigo)}
            className={`px-3 py-2 rounded-md text-[13px] font-medium text-left flex items-center justify-between border transition-colors ${
              rolSeleccionado === r.codigo
                ? 'border-brand text-brand bg-brand/10'
                : 'border-border text-text-primary hover:bg-surface'
            }`}
          >
            {r.nombre}
            {r.codigo === 'developer' && rolPrueba !== 'developer' && <Lock size={12} />}
          </button>
        ))}
      </div>
      <div className="flex-1 bg-surface-subtle rounded-lg border border-border p-4">
        {!rol ? (
          <div className="text-text-muted text-sm">Cargando...</div>
        ) : (
          <>
            <div className="font-semibold text-[13px] text-text-primary mb-3">Permisos de "{rol.nombre}"</div>
            {!puedeEditarEsteRol && (
              <div className="text-[12px] text-text-secondary mb-3">
                Solo alguien con el rol de prueba "Developer" puede editar estos permisos.
              </div>
            )}
            <div className="space-y-2">
              {permisos.map(p => {
                const checked = rol.permisos.includes(p.codigo);
                const esCandadoAutoproteccion = p.codigo === 'nav:config:accesos' && rolSeleccionado === rolPrueba;
                const disabled = !puedeEditarEsteRol || esCandadoAutoproteccion;
                return (
                  <label key={p.codigo} className={`flex items-center gap-2 text-[13px] text-text-primary ${disabled ? 'opacity-50' : ''}`}>
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={() => handleTogglePermiso(p.codigo)}
                    />
                    {p.descripcion}
                    {esCandadoAutoproteccion && (
                      <span className="text-[10px] text-text-secondary">🔒 no puedes quitártelo a ti mismo</span>
                    )}
                  </label>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
