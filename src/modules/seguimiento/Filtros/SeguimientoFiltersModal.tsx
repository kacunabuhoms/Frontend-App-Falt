import { X } from 'lucide-react';
import { SeguimientoFiltersState } from './SeguimientoFilters';
import { MaterialesRangeFilter } from './MaterialesRangeFilter';

export interface SeguimientoFiltersModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: SeguimientoFiltersState;
  onChange: (next: SeguimientoFiltersState) => void;
  zonasDisponibles: string[];
  motivosDisponibles: string[];
  estatusTrackingDisponibles: string[];
  tiposEmbalajeDisponibles: string[];
  responsablesDisponibles: string[];
  costosDisponibles: string[];
  materialesMinDisponible: number;
  materialesMaxDisponible: number;
}

export function SeguimientoFiltersModal({
  isOpen,
  onClose,
  state,
  onChange,
  zonasDisponibles,
  motivosDisponibles,
  estatusTrackingDisponibles,
  tiposEmbalajeDisponibles,
  responsablesDisponibles,
  costosDisponibles,
  materialesMinDisponible,
  materialesMaxDisponible
}: SeguimientoFiltersModalProps) {
  if (!isOpen) return null;

  const selectClass = "w-full px-3 py-2 border border-border rounded-md text-[13px] bg-surface text-text-primary focus:outline-none focus:border-brand";
  const labelClass = "block text-[12px] font-semibold text-text-muted uppercase tracking-[0.025em] mb-1.5";

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-surface-subtle rounded-xl shadow-xl border border-border w-full max-w-2xl max-h-[85vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-surface-subtle">
          <h2 className="text-lg font-bold text-text-primary">Más filtros</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-surface-subtle rounded-lg transition-colors text-text-muted">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Zona</label>
            <select value={state.zona} onChange={e => onChange({ ...state, zona: e.target.value })} className={selectClass}>
              <option value="">Todas las zonas</option>
              {zonasDisponibles.map(z => <option key={z} value={z}>{z}</option>)}
            </select>
          </div>

          <div>
            <label className={labelClass}>Motivo</label>
            <select value={state.motivo} onChange={e => onChange({ ...state, motivo: e.target.value })} className={selectClass}>
              <option value="">Todos los motivos</option>
              {motivosDisponibles.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>

          <div>
            <label className={labelClass}>Estatus tracking</label>
            <select value={state.estatusTracking} onChange={e => onChange({ ...state, estatusTracking: e.target.value })} className={selectClass}>
              <option value="">Todos los estatus</option>
              {estatusTrackingDisponibles.map(e => <option key={e} value={e}>{e}</option>)}
            </select>
          </div>

          <div>
            <label className={labelClass}>Tipo de embalaje</label>
            <select value={state.tipoEmbalaje} onChange={e => onChange({ ...state, tipoEmbalaje: e.target.value })} className={selectClass}>
              <option value="">Todos los tipos de embalaje</option>
              {tiposEmbalajeDisponibles.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label className={labelClass}>Responsable</label>
            <select value={state.responsable} onChange={e => onChange({ ...state, responsable: e.target.value })} className={selectClass}>
              <option value="">Todos los responsables</option>
              {responsablesDisponibles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div>
            <label className={labelClass}>Costo</label>
            <select value={state.costo} onChange={e => onChange({ ...state, costo: e.target.value })} className={selectClass}>
              <option value="">Todos los costos</option>
              {costosDisponibles.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className={labelClass}>Faltante</label>
            <select
              value={state.faltante}
              onChange={e => onChange({ ...state, faltante: e.target.value as '' | 'faltante' | 'extra' })}
              className={selectClass}
            >
              <option value="">Todos</option>
              <option value="faltante">Faltante</option>
              <option value="extra">Extra</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <MaterialesRangeFilter
              min={materialesMinDisponible}
              max={materialesMaxDisponible}
              valueMin={state.materialesMin}
              valueMax={state.materialesMax}
              onChange={(min, max) => onChange({ ...state, materialesMin: min, materialesMax: max })}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
