import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getAllCampanas, CampanaItem } from '../../../mocks/mockService';
import { Loader2 } from 'lucide-react';
import { ClientCard } from './ClientCard';
import { CampaignCard } from './CampaignCard';

export function CampaignSelector({ onContinue }: { onContinue: (c: CampanaItem) => void }) {
  const [campanas, setCampanas] = useState<CampanaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedClave, setSelectedClave] = useState<string | null>(null);

  useEffect(() => {
    getAllCampanas().then(data => {
      setCampanas(data);
      setLoading(false);
    });
  }, []);

  const clientesMap = new Map<string, string>();
  campanas.forEach(c => clientesMap.set(c.cliente_clave, c.cliente));
  const clientes = Array.from(clientesMap.entries())
    .map(([clave, nombre]) => ({ clave, nombre }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre));

  const campanasFiltradas = selectedClave ? campanas.filter(c => c.cliente_clave === selectedClave) : [];

  if (loading) {
    return <div className="flex items-center justify-center p-12 text-text-muted"><Loader2 className="animate-spin" /></div>;
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {!selectedClave ? (
        <>
          <h2 className="text-xl font-bold text-text-primary mb-6 text-center">Selecciona un cliente</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {clientes.map(c => (
              <ClientCard
                key={c.clave}
                clave={c.clave}
                nombre={c.nombre}
                size="lg"
                selected={false}
                onClick={() => setSelectedClave(c.clave)}
              />
            ))}
          </div>
        </>
      ) : (
        <div>
          <div className="flex items-center justify-between bg-surface-subtle border border-border rounded-lg px-4 py-3 mb-6">
            <div className="flex items-center gap-3">
              {clientes
                .filter(c => c.clave === selectedClave)
                .map(c => (
                  <ClientCard
                    key={c.clave}
                    clave={c.clave}
                    nombre={c.nombre}
                    size="sm"
                    selected={true}
                    onClick={() => {}}
                  />
                ))}
              <span className="text-sm font-semibold text-text-primary">
                {clientes.find(c => c.clave === selectedClave)?.nombre}
              </span>
            </div>
            <button
              onClick={() => setSelectedClave(null)}
              className="text-sm font-medium text-brand hover:underline"
            >
              Cambiar cliente
            </button>
          </div>

          <h2 className="text-lg font-bold text-text-primary mb-4">Selecciona una campaña</h2>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedClave}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {campanasFiltradas.map(campaign => (
                <CampaignCard
                  key={campaign.campaign_id}
                  campaign={campaign}
                  onClick={() => onContinue(campaign)}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
