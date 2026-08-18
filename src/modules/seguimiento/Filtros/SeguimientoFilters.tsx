import { Search, ChevronDown, SlidersHorizontal } from 'lucide-react';

export interface SeguimientoFiltersState {
  searchText: string;
  zona: string;
  motivo: string;
  estatusTracking: string;
  tipoEmbalaje: string;
  responsable: string;
  costo: string;
  faltante: '' | 'faltante' | 'extra';
  materialesMin: number | null;
  materialesMax: number | null;
}

export interface SeguimientoFiltersProps {
  state: SeguimientoFiltersState;
  onChange: (next: SeguimientoFiltersState) => void;
  zonasDisponibles: string[];
  motivosDisponibles: string[];
  estatusTrackingDisponibles: string[];
  onOpenMoreFilters: () => void;
}

export function SeguimientoFilters({
  state,
  onChange,
  zonasDisponibles,
  motivosDisponibles,
  estatusTrackingDisponibles,
  onOpenMoreFilters
}: SeguimientoFiltersProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 bg-surface-subtle p-4 rounded-xl border border-border shadow-sm mb-6">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
        <input
          type="text"
          value={state.searchText}
          onChange={e => onChange({ ...state, searchText: e.target.value })}
          placeholder="Buscar por sucursal o consecutivo..."
          className="w-full pl-10 pr-4 py-2 bg-surface-subtle border border-border rounded-lg text-[13px] text-text-primary focus:outline-none focus:border-brand focus:bg-surface transition-colors placeholder:text-text-muted"
        />
      </div>

      <div className="w-full md:w-[180px] relative">
        <select
          value={state.zona}
          onChange={e => onChange({ ...state, zona: e.target.value })}
          className="w-full pl-3 pr-10 py-2 bg-surface border border-border rounded-lg text-[13px] text-text-primary focus:outline-none focus:border-brand transition-colors appearance-none cursor-pointer"
        >
          <option value="">Todas las zonas</option>
          {zonasDisponibles.map(z => <option key={z} value={z}>{z}</option>)}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" size={16} />
      </div>

      <div className="w-full md:w-[180px] relative">
        <select
          value={state.motivo}
          onChange={e => onChange({ ...state, motivo: e.target.value })}
          className="w-full pl-3 pr-10 py-2 bg-surface border border-border rounded-lg text-[13px] text-text-primary focus:outline-none focus:border-brand transition-colors appearance-none cursor-pointer"
        >
          <option value="">Todos los motivos</option>
          {motivosDisponibles.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" size={16} />
      </div>

      <div className="w-full md:w-[180px] relative">
        <select
          value={state.estatusTracking}
          onChange={e => onChange({ ...state, estatusTracking: e.target.value })}
          className="w-full pl-3 pr-10 py-2 bg-surface border border-border rounded-lg text-[13px] text-text-primary focus:outline-none focus:border-brand transition-colors appearance-none cursor-pointer"
        >
          <option value="">Todos los estatus</option>
          {estatusTrackingDisponibles.map(e => <option key={e} value={e}>{e}</option>)}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" size={16} />
      </div>

      <button
        onClick={onOpenMoreFilters}
        className="flex items-center justify-center gap-2 px-4 py-2 bg-surface border border-border rounded-lg text-[13px] font-medium text-text-primary hover:bg-surface-subtle transition-colors whitespace-nowrap flex-shrink-0"
      >
        <SlidersHorizontal size={16} />
        Más filtros
      </button>
    </div>
  );
}
