import { useState, useEffect, useMemo } from 'react';
import { Loader2 } from 'lucide-react';
import { CampaignSelector } from '../validacion/SeleccionCampana/SeleccionCampana';
import { CampanaItem, TicketResumen, Sucursal, getTickets, getSucursales } from '../../mocks/mockService';
import { SeguimientoFilters, SeguimientoFiltersState } from './Filtros/SeguimientoFilters';
import { SeguimientoFiltersModal } from './Filtros/SeguimientoFiltersModal';
import { TicketsTable } from './TicketsTable';

export function SeguimientoModule() {
  const [selectedCampaign, setSelectedCampaign] = useState<CampanaItem | null>(null);
  
  const [tickets, setTickets] = useState<TicketResumen[]>([]);
  const [sucursales, setSucursales] = useState<Sucursal[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<SeguimientoFiltersState>({
    searchText: '',
    zona: '',
    motivo: '',
    estatusTracking: '',
    tipoEmbalaje: '',
    responsable: '',
    costo: '',
    faltante: '',
    materialesMin: null,
    materialesMax: null
  });
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  useEffect(() => {
    if (!selectedCampaign) return;
    
    let mounted = true;
    setLoading(true);
    
    Promise.all([
      getTickets(selectedCampaign.campaign_id),
      getSucursales(selectedCampaign.campaign_id).then(r => r.sucursales)
    ]).then(([ticketsData, sucursalesData]) => {
      if (mounted) {
        setTickets(ticketsData);
        setSucursales(sucursalesData);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
    };
  }, [selectedCampaign]);

  const zonasDisponibles = useMemo(() => {
    const sucursalesConTicket = sucursales.filter(s => tickets.some(t => t.id_sucursal === s.id_sucursal));
    return Array.from(new Set(sucursalesConTicket.map(s => s.zona).filter(Boolean))).sort();
  }, [sucursales, tickets]);

  const motivosDisponibles = useMemo(() => {
    return Array.from(new Set(tickets.map(t => t.motivo).filter(Boolean))).sort();
  }, [tickets]);

  const tiposEmbalajeDisponibles = useMemo(() => {
    return Array.from(new Set(tickets.map(t => t.tipo_embalaje).filter(Boolean))).sort();
  }, [tickets]);

  const estatusTrackingDisponibles = useMemo(() => {
    return tickets.length > 0 ? ['N/A'] : [];
  }, [tickets]);

  const responsablesDisponibles = useMemo(() => {
    return Array.from(new Set(tickets.map(t => t.responsable).filter(Boolean))).sort();
  }, [tickets]);

  const costosDisponibles = useMemo(() => {
    return Array.from(new Set(tickets.map(t => t.costo).filter(Boolean))).sort();
  }, [tickets]);

  const materialesMinDisponible = useMemo(() => {
    return tickets.length > 0 ? Math.min(...tickets.map(t => t.total_materiales)) : 0;
  }, [tickets]);

  const materialesMaxDisponible = useMemo(() => {
    return tickets.length > 0 ? Math.max(...tickets.map(t => t.total_materiales)) : 0;
  }, [tickets]);

  const ticketsFiltrados = useMemo(() => {
    return tickets.filter(ticket => {
      const sucursal = sucursales.find(s => s.id_sucursal === ticket.id_sucursal);
      
      if (filters.searchText) {
        const query = filters.searchText.toLowerCase();
        const searchName = (sucursal?.nombre || ticket.nombre_sucursal || "").toLowerCase();
        const searchConsecutivo = String(sucursal?.consecutivo_historico || "").toLowerCase();
        if (!searchName.includes(query) && !searchConsecutivo.includes(query)) {
          return false;
        }
      }
      
      if (filters.zona && sucursal?.zona !== filters.zona) return false;
      if (filters.motivo && ticket.motivo !== filters.motivo) return false;
      if (filters.tipoEmbalaje && ticket.tipo_embalaje !== filters.tipoEmbalaje) return false;
      if (filters.estatusTracking && filters.estatusTracking !== 'N/A') return false;
      if (filters.responsable && ticket.responsable !== filters.responsable) return false;
      if (filters.costo && ticket.costo !== filters.costo) return false;
      if (filters.faltante === 'faltante' && !ticket.faltante) return false;
      if (filters.faltante === 'extra' && ticket.faltante) return false;
      if (filters.materialesMin !== null && ticket.total_materiales < filters.materialesMin) return false;
      if (filters.materialesMax !== null && ticket.total_materiales > filters.materialesMax) return false;
      
      return true;
    });
  }, [tickets, sucursales, filters]);

  if (!selectedCampaign) {
    return (
      <div className="flex items-start justify-center h-full pt-12">
        <CampaignSelector onContinue={setSelectedCampaign} />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="bg-surface-subtle border-b border-border px-6 py-4 flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Seguimiento de Tickets</h1>
          <p className="text-[13px] text-text-secondary mt-0.5">{selectedCampaign.campana}</p>
        </div>
        <button
          onClick={() => setSelectedCampaign(null)}
          className="text-sm font-medium text-brand hover:underline"
        >
          Cambiar campaña
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="animate-spin text-text-muted" size={32} />
          </div>
        ) : (
          <>
            <SeguimientoFilters
              state={filters}
              onChange={setFilters}
              zonasDisponibles={zonasDisponibles}
              motivosDisponibles={motivosDisponibles}
              estatusTrackingDisponibles={estatusTrackingDisponibles}
              onOpenMoreFilters={() => setShowMoreFilters(true)}
            />
            <TicketsTable tickets={ticketsFiltrados} sucursales={sucursales} />
          </>
        )}
      </div>
      
      <SeguimientoFiltersModal
        isOpen={showMoreFilters}
        onClose={() => setShowMoreFilters(false)}
        state={filters}
        onChange={setFilters}
        zonasDisponibles={zonasDisponibles}
        motivosDisponibles={motivosDisponibles}
        estatusTrackingDisponibles={estatusTrackingDisponibles}
        tiposEmbalajeDisponibles={tiposEmbalajeDisponibles}
        responsablesDisponibles={responsablesDisponibles}
        costosDisponibles={costosDisponibles}
        materialesMinDisponible={materialesMinDisponible}
        materialesMaxDisponible={materialesMaxDisponible}
      />
    </div>
  );
}
