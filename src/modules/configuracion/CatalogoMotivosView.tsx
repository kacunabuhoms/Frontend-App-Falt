import { useEffect, useState } from 'react';
import { Lock, Trash2, Pencil, Plus } from 'lucide-react';
import { getConfig, updateMotivos } from '../../mocks/mockService';

const CODIGOS_SISTEMA = ['KI', 'OT'];

export function CatalogoMotivosView() {
  const [motivos, setMotivos] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState<string | null>(null);
  const [textoEdicion, setTextoEdicion] = useState('');
  const [agregando, setAgregando] = useState(false);
  const [nuevoCodigo, setNuevoCodigo] = useState('');
  const [nuevoTexto, setNuevoTexto] = useState('');
  const [errorCodigo, setErrorCodigo] = useState('');

  useEffect(() => {
    getConfig().then(config => {
      setMotivos(config.motivos);
      setLoading(false);
    });
  }, []);

  const persistir = async (siguiente: Record<string, string>) => {
    setMotivos(siguiente);
    await updateMotivos(siguiente);
  };

  const iniciarEdicion = (codigo: string) => {
    setEditando(codigo);
    setTextoEdicion(motivos[codigo]);
  };

  const guardarEdicion = () => {
    if (!editando) return;
    persistir({ ...motivos, [editando]: textoEdicion });
    setEditando(null);
  };

  const eliminar = (codigo: string) => {
    const { [codigo]: _omitido, ...resto } = motivos;
    persistir(resto);
  };

  const agregar = () => {
    const codigo = nuevoCodigo.trim().toUpperCase();
    if (!codigo || !nuevoTexto.trim()) return;
    if (motivos[codigo] !== undefined) {
      setErrorCodigo('Ya existe un motivo con ese código.');
      return;
    }
    persistir({ ...motivos, [codigo]: nuevoTexto.trim() });
    setAgregando(false);
    setNuevoCodigo('');
    setNuevoTexto('');
    setErrorCodigo('');
  };

  if (loading) {
    return <div className="p-6 text-text-muted text-sm">Cargando...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-lg font-semibold text-text-primary mb-4">Catálogo de motivos</h1>
      <div className="bg-surface-subtle rounded-lg border border-border overflow-hidden">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="bg-sidebar text-[#94A3B8] text-left">
              <th className="px-4 py-2.5 font-medium w-[90px]">Código</th>
              <th className="px-4 py-2.5 font-medium">Texto</th>
              <th className="px-4 py-2.5 font-medium w-[110px]"></th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(motivos).map(([codigo, texto]) => {
              const esSistema = CODIGOS_SISTEMA.includes(codigo);
              return (
                <tr key={codigo} className={`border-t border-border ${esSistema ? 'bg-brand/5' : ''}`}>
                  <td className="px-4 py-2.5 text-text-secondary">
                    {codigo} {esSistema && <Lock size={11} className="inline ml-1" />}
                  </td>
                  <td className="px-4 py-2.5 text-text-primary">
                    {editando === codigo ? (
                      <input
                        autoFocus
                        value={textoEdicion}
                        onChange={e => setTextoEdicion(e.target.value)}
                        onBlur={guardarEdicion}
                        onKeyDown={e => e.key === 'Enter' && guardarEdicion()}
                        className="border border-brand rounded px-2 py-0.5 text-[13px] w-full bg-surface-subtle text-text-primary"
                      />
                    ) : texto}
                  </td>
                  <td className="px-4 py-2.5 text-brand">
                    <div className="flex items-center gap-2">
                      <button onClick={() => iniciarEdicion(codigo)} title="Editar texto"><Pencil size={13} /></button>
                      {!esSistema && (
                        <button onClick={() => eliminar(codigo)} title="Eliminar"><Trash2 size={13} /></button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="p-3 border-t border-border">
          {agregando ? (
            <div className="flex items-center gap-2">
              <input
                placeholder="Código"
                value={nuevoCodigo}
                onChange={e => { setNuevoCodigo(e.target.value); setErrorCodigo(''); }}
                className="border border-border rounded px-2 py-1 text-[13px] w-[80px] bg-surface-subtle text-text-primary"
              />
              <input
                placeholder="Texto del motivo"
                value={nuevoTexto}
                onChange={e => setNuevoTexto(e.target.value)}
                className="border border-border rounded px-2 py-1 text-[13px] flex-1 bg-surface-subtle text-text-primary"
              />
              <button onClick={agregar} className="text-brand text-[13px] font-medium">Guardar</button>
              <button onClick={() => { setAgregando(false); setErrorCodigo(''); }} className="text-text-secondary text-[13px]">Cancelar</button>
              {errorCodigo && <span className="text-red-500 text-[12px]">{errorCodigo}</span>}
            </div>
          ) : (
            <button onClick={() => setAgregando(true)} className="flex items-center gap-1.5 text-brand text-[13px] font-medium">
              <Plus size={14} /> Agregar motivo
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
