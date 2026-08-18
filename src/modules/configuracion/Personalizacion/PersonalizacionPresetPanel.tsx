import { useEffect, useMemo, useState } from 'react';
import { PersonalizacionUsuario, getTemasDisponibles, getPersonalizacionUsuario, updatePersonalizacionUsuario } from '../../../mocks/mockService';
import { useAuth } from '../../../app/providers/AuthContext';
import { aplicarTema } from '../../../theme/aplicarTema';
import { TemaPreset } from '../../../theme/presets';
import { TemaPreviewPanel } from './TemaPreviewPanel';

const NOMBRE_GRUPO: Record<string, string> = {
  neutro: 'Neutro',
  azul: 'Azul',
  verde: 'Verde',
  morado: 'Morado',
  naranja: 'Naranja',
  rojo: 'Rojo',
  rosado: 'Rosado',
};

export function PersonalizacionPresetPanel() {
  const { currentEmpleado } = useAuth();
  const idEmpleado = currentEmpleado?.id_empleado ?? 1;
  const [temas, setTemas] = useState<TemaPreset[]>([]);
  const [data, setData] = useState<PersonalizacionUsuario | null>(null);
  const [previewTemaId, setPreviewTemaId] = useState<string | null>(null);

  useEffect(() => {
    getTemasDisponibles().then(setTemas);
    getPersonalizacionUsuario(idEmpleado).then(setData);
  }, [idEmpleado]);

  const grupos = useMemo(() => {
    const orden: string[] = [];
    const porGrupo: Record<string, TemaPreset[]> = {};
    for (const t of temas) {
      if (!porGrupo[t.grupo]) {
        porGrupo[t.grupo] = [];
        orden.push(t.grupo);
      }
      porGrupo[t.grupo].push(t);
    }
    return orden.map(grupo => ({ grupo, items: porGrupo[grupo] }));
  }, [temas]);

  const aplicarPreview = async () => {
    if (!previewTemaId) return;
    setData({ temaId: previewTemaId });
    aplicarTema(previewTemaId);
    await updatePersonalizacionUsuario(idEmpleado, { temaId: previewTemaId });
  };

  if (!data) {
    return <div className="text-text-secondary text-sm">Cargando...</div>;
  }

  return (
    <div className="bg-surface-subtle rounded-lg border border-border p-4 max-w-2xl">
      <div className="font-semibold text-[13px] text-text-primary mb-1">Tema de la aplicación</div>
      <div className="text-[12px] text-text-secondary mb-3">
        Solo para mí — no afecta a nadie más. Elige un tema para probarlo antes de aplicarlo.
      </div>

      <div className="flex flex-col gap-2 mb-4">
        {grupos.map(({ grupo, items }) => (
          <div key={grupo} className="flex items-center gap-2">
            <span className="text-[11px] text-text-secondary w-16 shrink-0">
              {NOMBRE_GRUPO[grupo] ?? grupo}
            </span>
            <div className="flex gap-2">
              {items.map(t => {
                const esAplicado = data.temaId === t.id;
                const esPreview = previewTemaId === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setPreviewTemaId(t.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[12px] font-medium border transition-colors ${
                      esPreview
                        ? 'border-brand text-brand bg-brand/10'
                        : esAplicado
                        ? 'border-text-secondary text-text-primary bg-surface'
                        : 'border-border text-text-primary hover:bg-surface'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: t.swatch }} />
                    {t.nombre}
                    {esAplicado && <span className="text-[10px] text-text-muted">(actual)</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <TemaPreviewPanel temaId={previewTemaId} />

      {previewTemaId && previewTemaId !== data.temaId && (
        <button
          onClick={aplicarPreview}
          className="mt-4 px-4 py-2 rounded-md text-[13px] font-medium bg-brand hover:bg-brand-hover text-white"
        >
          Aplicar este tema
        </button>
      )}
    </div>
  );
}
