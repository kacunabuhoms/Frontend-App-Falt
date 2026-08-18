import { TicketLock } from '../../../services/lockService';
import { AlertTriangle } from 'lucide-react';

export interface TicketCollisionModalProps {
  lock: TicketLock | null;
  onClose: () => void;
}

export function TicketCollisionModal({ lock, onClose }: TicketCollisionModalProps) {
  if (!lock) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-surface-subtle rounded-xl shadow-lg max-w-md w-full p-6 border border-border">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={20} className="text-amber-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-text-primary">Este reporte ya está en proceso</h3>
            <p className="text-sm text-text-secondary mt-1">
              Este reporte ya está en proceso{lock.held_by ? ` — actualmente lo está validando ${lock.held_by}.` : '.'}
            </p>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-[13px] font-semibold text-text-primary bg-surface-subtle border border-border hover:bg-surface transition-colors"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
