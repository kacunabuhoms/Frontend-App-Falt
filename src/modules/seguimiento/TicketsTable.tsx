import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { TicketResumen, Sucursal } from '../../mocks/mockService';
import { TicketDetailDrawer } from './TicketDetailDrawer';

export interface TicketsTableProps {
  tickets: TicketResumen[];
  sucursales: Sucursal[];
}

export function TicketsTable({ tickets, sucursales }: TicketsTableProps) {
  const [selectedTicket, setSelectedTicket] = useState<TicketResumen | null>(null);

  const handleRowClick = (ticket: TicketResumen) => {
    setSelectedTicket(prev => (prev?.id_ticket === ticket.id_ticket ? null : ticket));
  };

  const selectedSucursal = selectedTicket
    ? sucursales.find(s => s.id_sucursal === selectedTicket.id_sucursal)
    : undefined;

  return (
    <>
      <div className="relative z-50 bg-surface-subtle border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-surface">
                <th className="py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Sucursal</th>
                <th className="py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Consecutivo</th>
                <th className="py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">FarmID</th>
                <th className="py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Zona</th>
                <th className="py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider"># Materiales marcados</th>
                <th className="py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Tipo de embalaje</th>
                <th className="py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Motivo</th>
                <th className="py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Paquetería</th>
                <th className="py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Guía</th>
                <th className="py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Estatus tracking</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface-subtle">
              {tickets.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-sm text-text-secondary">
                    No hay tickets que coincidan con los filtros
                  </td>
                </tr>
              ) : (
                tickets.map((ticket) => {
                  const sucursal = sucursales.find(s => s.id_sucursal === ticket.id_sucursal);
                  const isSelected = selectedTicket?.id_ticket === ticket.id_ticket;

                  return (
                    <tr
                      key={ticket.id_ticket}
                      className={`hover:bg-surface cursor-pointer transition-colors ${isSelected ? 'bg-row-expanded' : ''}`}
                      onClick={() => handleRowClick(ticket)}
                    >
                      <td className="py-3 px-4 text-sm text-text-primary whitespace-nowrap">{sucursal ? sucursal.nombre : ticket.nombre_sucursal}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary whitespace-nowrap">{sucursal ? sucursal.consecutivo_historico : "—"}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary whitespace-nowrap">{sucursal ? sucursal.farm_id : "—"}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary whitespace-nowrap">{sucursal ? sucursal.zona : "—"}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary whitespace-nowrap">{ticket.total_materiales}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary whitespace-nowrap">{ticket.tipo_embalaje || "—"}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary whitespace-nowrap">{ticket.motivo || "—"}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary whitespace-nowrap">N/A</td>
                      <td className="py-3 px-4 text-sm text-text-secondary whitespace-nowrap">N/A</td>
                      <td className="py-3 px-4 text-sm text-text-secondary whitespace-nowrap">N/A</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {selectedTicket && (
          <TicketDetailDrawer
            key="ticket-detail-drawer"
            ticket={selectedTicket}
            sucursal={selectedSucursal}
            onClose={() => setSelectedTicket(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
