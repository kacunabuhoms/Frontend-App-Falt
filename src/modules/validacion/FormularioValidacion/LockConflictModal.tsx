import { AlertTriangle } from 'lucide-react';

export interface LockConflictModalProps {
  isOpen: boolean;
  heldBy?: string;
  onDiscardAndReturn: () => void;
  onReturnToTicket: () => void;
}

export function LockConflictModal({ isOpen, heldBy, onDiscardAndReturn, onReturnToTicket }: LockConflictModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6 border border-[#E2E8F0]">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={20} className="text-amber-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#0F172A]">Conflicto de validación</h3>
            <p className="text-[13px] text-[#64748B] mt-1 leading-relaxed">
              Se perdió la conexión y alguien más tomó este ticket mientras tanto{heldBy ? ` — actualmente lo está validando ${heldBy}.` : '.'}
            </p>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button 
            onClick={onReturnToTicket}
            className="px-4 py-2 rounded-lg text-[13px] font-semibold text-[#475569] border border-[#E2E8F0] hover:bg-slate-50 transition-colors"
          >
            Regresar
          </button>
          <button 
            onClick={onDiscardAndReturn}
            className="px-4 py-2 rounded-lg text-[13px] font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors"
          >
            Eliminar ticket y continuar
          </button>
        </div>
      </div>
    </div>
  );
}
