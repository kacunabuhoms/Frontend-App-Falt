import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Package, Loader2 } from 'lucide-react';
import { getTicketDetalle, RegistrarTicketInput, TicketResumen, Sucursal } from '../../mocks/mockService';
import { MaterialImageModal } from '../../shared/components/MaterialImageModal';

export interface TicketDetailDrawerProps {
  ticket: TicketResumen;
  sucursal: Sucursal | undefined;
  onClose: () => void;
}

export function TicketDetailDrawer({ ticket, sucursal, onClose }: TicketDetailDrawerProps) {
  const [detalle, setDetalle] = useState<(RegistrarTicketInput & { id_ticket: number }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalImages, setModalImages] = useState<{ images: string[]; initialIndex: number } | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setDetalle(null);
    getTicketDetalle(ticket.id_ticket).then(data => {
      if (mounted) {
        setDetalle(data);
        setLoading(false);
      }
    });
    return () => { mounted = false; };
  }, [ticket.id_ticket]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const materialesDistribucion = sucursal?.materiales ?? [];

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} />

      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="fixed inset-y-0 right-0 w-[420px] bg-surface-subtle border-l border-border shadow-2xl z-50 flex flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-surface flex-shrink-0">
          <h2 className="text-base font-bold text-text-primary truncate">
            {sucursal ? sucursal.nombre : ticket.nombre_sucursal}
          </h2>
          <button onClick={onClose} className="p-1.5 hover:bg-surface-subtle rounded-lg transition-colors text-text-muted flex-shrink-0">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 gap-3 px-5 py-4 border-b border-border">
            <div>
              <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">Consecutivo</span>
              <span className="text-sm text-text-primary">{sucursal ? sucursal.consecutivo_historico : "—"}</span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">FarmID</span>
              <span className="text-sm text-text-primary">{sucursal ? sucursal.farm_id : "—"}</span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">Zona</span>
              <span className="text-sm text-text-primary">{sucursal ? sucursal.zona : "—"}</span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">Tipo de embalaje</span>
              <span className="text-sm text-text-primary">{ticket.tipo_embalaje || "—"}</span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">Motivo</span>
              <span className="text-sm text-text-primary">{ticket.motivo || "—"}</span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">Paquetería</span>
              <span className="text-sm text-text-primary">N/A</span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">Guía</span>
              <span className="text-sm text-text-primary">N/A</span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">Estatus tracking</span>
              <span className="text-sm text-text-primary">N/A</span>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="animate-spin text-text-muted" size={24} />
            </div>
          ) : !detalle ? (
            <div className="text-center py-12 text-sm text-text-secondary">
              No se encontró el detalle de este ticket
            </div>
          ) : (
            <div className="px-5 py-4 space-y-5">
              <div className="space-y-3">
                <div>
                  <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">Comentarios</span>
                  <span className="text-sm text-text-primary whitespace-pre-wrap">{detalle.comentarios || "Sin comentarios"}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">Costo</span>
                  <span className="text-sm text-text-primary">{detalle.costo || "No definido"}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">Responsable</span>
                  <span className="text-sm text-text-primary">{detalle.responsable || "No definido"}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">Fecha de resolución</span>
                  <span className="text-sm text-text-primary">{detalle.fecha_resolucion || "No definida"}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">Fecha de creación</span>
                  <span className="text-sm text-text-primary">{ticket.fecha_emision || "No definida"}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-0.5">Tipo de ticket</span>
                  <span className="text-sm text-text-primary">{ticket.faltante ? "Material Faltante" : "Extra"}</span>
                </div>
              </div>

              {detalle.materiales.length > 0 && (
                <div>
                  <span className="block text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-2">Materiales</span>
                  <div className="grid grid-cols-3 gap-2">
                    {detalle.materiales.map((mat, i) => {
                      const distribucion = materialesDistribucion.find(d => d.sku === mat.sku);
                      const imagenes = distribucion?.imagenes ?? [];
                      return (
                        <div key={i} className="bg-surface border border-border rounded-lg p-2 shadow-sm flex flex-col gap-1.5">
                          <button
                            type="button"
                            onClick={() => imagenes.length > 0 && setModalImages({ images: imagenes, initialIndex: 0 })}
                            className="w-full aspect-square rounded-md bg-surface-subtle overflow-hidden flex items-center justify-center disabled:cursor-default"
                            disabled={imagenes.length === 0}
                          >
                            {imagenes[0] ? (
                              <img src={imagenes[0]} alt={mat.nombre_material} className="w-full h-full object-cover" />
                            ) : (
                              <Package className="text-text-muted" size={22} />
                            )}
                          </button>
                          <div>
                            <p className="text-[12px] font-medium text-text-primary leading-tight">{mat.nombre_material}</p>
                            <p className="text-[11px] text-text-muted">{mat.sku}</p>
                          </div>
                          <div className="text-[11px] space-y-0.5">
                            <p className="text-text-secondary">Solicitada: {distribucion ? distribucion.cantidad : "No solicitado"}</p>
                            <p className="font-medium text-text-primary">Validado: {mat.cantidad_faltante}</p>
                          </div>
                          {mat.comentario && (
                            <p className="text-[11px] text-text-secondary border-t border-border pt-1">{mat.comentario}</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>

      <MaterialImageModal
        images={modalImages?.images ?? null}
        initialIndex={modalImages?.initialIndex}
        onClose={() => setModalImages(null)}
      />
    </>
  );
}
