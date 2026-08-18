import { useEffect, useState } from 'react';
import { Trash2, Plus } from 'lucide-react';
import { getConfig, updateEmbalaje } from '../../mocks/mockService';

export function TiposEmbalajeView() {
  const [embalaje, setEmbalaje] = useState<Record<string, Record<string, string>>>({});
  const [loading, setLoading] = useState(true);
  const [nuevaCategoria, setNuevaCategoria] = useState<string | null>(null);
  const [nombreNuevaCategoria, setNombreNuevaCategoria] = useState('');
  const [nuevaSubopcion, setNuevaSubopcion] = useState<{ categoria: string; id: string; texto: string } | null>(null);

  useEffect(() => {
    getConfig().then(config => {
      setEmbalaje(config.embalaje);
      setLoading(false);
    });
  }, []);

  const persistir = async (siguiente: Record<string, Record<string, string>>) => {
    setEmbalaje(siguiente);
    await updateEmbalaje(siguiente);
  };

  const renombrarCategoria = (categoriaActual: string, nuevoNombre: string) => {
    if (!nuevoNombre.trim() || nuevoNombre === categoriaActual) return;
    const { [categoriaActual]: subopciones, ...resto } = embalaje;
    persistir({ ...resto, [nuevoNombre.trim()]: subopciones });
  };

  const eliminarCategoria = (categoria: string) => {
    const { [categoria]: _omitido, ...resto } = embalaje;
    persistir(resto);
  };

  const agregarCategoria = () => {
    const nombre = nombreNuevaCategoria.trim();
    if (!nombre || embalaje[nombre] !== undefined) return;
    persistir({ ...embalaje, [nombre]: {} });
    setNuevaCategoria(null);
    setNombreNuevaCategoria('');
  };

  const renombrarSubopcionTexto = (categoria: string, id: string, texto: string) => {
    persistir({ ...embalaje, [categoria]: { ...embalaje[categoria], [id]: texto } });
  };

  const eliminarSubopcion = (categoria: string, id: string) => {
    const { [id]: _omitido, ...resto } = embalaje[categoria];
    persistir({ ...embalaje, [categoria]: resto });
  };

  const agregarSubopcion = () => {
    if (!nuevaSubopcion) return;
    const { categoria, id, texto } = nuevaSubopcion;
    if (!id.trim() || !texto.trim() || embalaje[categoria][id] !== undefined) return;
    persistir({ ...embalaje, [categoria]: { ...embalaje[categoria], [id.trim()]: texto.trim() } });
    setNuevaSubopcion(null);
  };

  if (loading) {
    return <div className="p-6 text-text-muted text-sm">Cargando...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-lg font-semibold text-text-primary mb-4">Tipos de embalaje</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {Object.entries(embalaje).map(([categoria, subopciones]) => (
          <div key={categoria} className="bg-surface-subtle rounded-lg border border-border p-3.5">
            <div className="flex items-center justify-between mb-2.5">
              <input
                defaultValue={categoria}
                onBlur={e => renombrarCategoria(categoria, e.target.value)}
                className="font-semibold text-[13px] text-text-primary border-none outline-none bg-transparent w-2/3"
              />
              <button onClick={() => eliminarCategoria(categoria)} title="Eliminar categoría" className="text-brand">
                <Trash2 size={13} />
              </button>
            </div>
            <div className="flex flex-col gap-1.5">
              {Object.entries(subopciones).map(([id, texto]) => (
                <div key={id} className="bg-surface rounded-md px-2 py-1 text-[11.5px] flex items-center justify-between">
                  <span className="text-text-secondary">{id} ·</span>
                  <input
                    defaultValue={texto}
                    onBlur={e => renombrarSubopcionTexto(categoria, id, e.target.value)}
                    className="flex-1 mx-1.5 bg-transparent border-none outline-none text-text-primary"
                  />
                  <button onClick={() => eliminarSubopcion(categoria, id)} className="text-brand"><Trash2 size={11} /></button>
                </div>
              ))}
              {nuevaSubopcion?.categoria === categoria ? (
                <div className="flex items-center gap-1 mt-1">
                  <input
                    placeholder="ID"
                    className="w-[60px] border border-border rounded px-1.5 py-0.5 text-[11px] bg-surface-subtle text-text-primary"
                    onChange={e => setNuevaSubopcion({ ...nuevaSubopcion, id: e.target.value })}
                  />
                  <input
                    placeholder="Texto"
                    className="flex-1 border border-border rounded px-1.5 py-0.5 text-[11px] bg-surface-subtle text-text-primary"
                    onChange={e => setNuevaSubopcion({ ...nuevaSubopcion, texto: e.target.value })}
                  />
                  <button onClick={agregarSubopcion} className="text-brand text-[11px] font-medium">OK</button>
                </div>
              ) : (
                <button
                  onClick={() => setNuevaSubopcion({ categoria, id: '', texto: '' })}
                  className="text-brand text-[11.5px] text-left mt-1 flex items-center gap-1"
                >
                  <Plus size={12} /> subopción
                </button>
              )}
            </div>
          </div>
        ))}

        {nuevaCategoria !== null ? (
          <div className="rounded-lg border border-dashed border-border p-3.5 flex flex-col gap-2 items-center justify-center">
            <input
              autoFocus
              placeholder="Nombre de la categoría"
              value={nombreNuevaCategoria}
              onChange={e => setNombreNuevaCategoria(e.target.value)}
              className="border border-border rounded px-2 py-1 text-[12px] w-full bg-surface-subtle text-text-primary"
            />
            <button onClick={agregarCategoria} className="text-brand text-[12px] font-medium">Crear</button>
          </div>
        ) : (
          <button
            onClick={() => setNuevaCategoria('')}
            className="rounded-lg border border-dashed border-border p-3.5 flex items-center justify-center gap-1.5 text-brand text-[13px] min-h-[80px]"
          >
            <Plus size={14} /> Nueva categoría
          </button>
        )}
      </div>
    </div>
  );
}
