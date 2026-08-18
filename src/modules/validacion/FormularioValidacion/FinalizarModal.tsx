import { AlertCircle, Loader2, X } from 'lucide-react';
import { AppConfig, CostoCategoria } from '../../../mocks/mockService';

export interface Step4FinalizarTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  
  tipoTicket: 'faltante' | 'extra' | null;
  setTipoTicket: (val: 'faltante' | 'extra' | null) => void;
  
  motivo: string;
  setMotivo: (val: string) => void;
  motivosList: [string, string][];
  
  motivoOtros: string;
  setMotivoOtros: (val: string) => void;
  
  costo: CostoCategoria | '';
  setCosto: (val: CostoCategoria | '') => void;
  
  embalajeCategories: string[];
  embalajeCat: string;
  setEmbalajeCat: (val: string) => void;
  
  embalajeSub: string;
  setEmbalajeSub: (val: string) => void;
  
  config: AppConfig;
  
  comentariosGenerales: string;
  setComentariosGenerales: (val: string) => void;
  
  isValid: { ok: boolean; missingFields: string[] };
  handleSubmit: () => void;
  submitting: boolean;
}

export function Step4FinalizarTicketModal({
  isOpen,
  onClose,
  tipoTicket, setTipoTicket,
  motivo, setMotivo, motivosList,
  motivoOtros, setMotivoOtros,
  costo, setCosto,
  embalajeCategories, embalajeCat, setEmbalajeCat,
  embalajeSub, setEmbalajeSub,
  config,
  comentariosGenerales, setComentariosGenerales,
  isValid,
  handleSubmit,
  submitting
}: Step4FinalizarTicketModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-surface-subtle rounded-lg shadow-xl w-full max-w-xl max-h-full flex flex-col overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-4 border-b border-border flex justify-between items-center bg-surface flex-shrink-0">
          <h2 className="text-[16px] font-bold text-text-primary">Finalizar Registro de Ticket</h2>
          <button onClick={onClose} className="text-text-secondary hover:text-text-primary p-1 cursor-pointer transition-colors">
            <X size={18} />
          </button>
        </div>
        
        <div className="p-4 overflow-y-auto flex-1">
          {/* Clasificación de Ticket */}
          <div className="mb-5 bg-surface p-3 rounded-lg border border-border">
            <label className="text-[11px] font-semibold text-text-secondary uppercase tracking-[0.025em] mb-2.5 block text-center">Clasificación de Ticket</label>
            <div className="flex gap-2">
              <button 
                onClick={() => setTipoTicket('faltante')}
                className={`flex-1 py-2 px-2 rounded-md border text-[12px] font-semibold transition-all ${tipoTicket === 'faltante' ? 'bg-red-50 border-red-500 text-red-700 shadow-sm' : 'bg-surface-subtle border-border text-text-secondary hover:bg-red-50/50 hover:text-red-600 cursor-pointer'}`}
              >
                Material Faltante
              </button>
              <button 
                onClick={() => setTipoTicket('extra')}
                className={`flex-1 py-2 px-2 rounded-md border text-[12px] font-semibold transition-all ${tipoTicket === 'extra' ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm' : 'bg-surface-subtle border-border text-text-secondary hover:bg-emerald-50/50 hover:text-emerald-600 cursor-pointer'}`}
              >
                Material extra o no solicitado inicialmente
              </button>
            </div>
          </div>

          {/* Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-semibold text-text-secondary uppercase tracking-[0.025em]">Motivo</label>
              <select
                value={motivo}
                onChange={e => setMotivo(e.target.value)}
                disabled={!tipoTicket}
                title={motivo === 'KI' ? 'Cambiar este motivo también desactivará el flag "Kit incompleto" en la lista de materiales de Validación' : undefined}
                className="px-2.5 py-1.5 border border-border rounded-md text-[13px] bg-surface-subtle focus:outline-2 focus:outline-brand focus:-outline-offset-1 text-text-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="">Seleccione...</option>
                {motivosList.map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
              {motivo === 'OT' && (
                <input type="text" value={motivoOtros} onChange={e => setMotivoOtros(e.target.value)} disabled={!tipoTicket} placeholder="Especifique el motivo..." className="mt-2 px-2.5 py-1.5 border border-border rounded-md text-[13px] bg-surface-subtle focus:outline-2 focus:outline-brand focus:-outline-offset-1 text-text-primary disabled:opacity-50 disabled:cursor-not-allowed" required />
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-semibold text-text-secondary uppercase tracking-[0.025em]">Responsable Costo</label>
              <div className="flex gap-1.5">
                {['BL', 'BM', 'Cliente'].map(c => (
                  <button
                    key={c}
                    disabled={!tipoTicket}
                    onClick={() => setCosto(c as CostoCategoria)}
                    className={`px-3 py-1 rounded-[20px] text-[12px] border transition-colors ${!tipoTicket ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${costo === c ? 'bg-brand text-white border-brand' : 'bg-surface-subtle border-border text-text-primary'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            
            {embalajeCategories.length > 0 && (
              <div className="md:col-span-2 flex flex-col gap-1 mt-1">
                <label className="text-[11px] font-semibold text-text-secondary uppercase tracking-[0.025em]">Tipo de Embalaje</label>
                <div className="flex gap-4 mb-2">
                  {embalajeCategories.map(cat => (
                    <div 
                      key={cat} 
                      onClick={() => { if (tipoTicket) { setEmbalajeCat(cat); setEmbalajeSub(''); } }}
                      className={`text-[12px] ${!tipoTicket ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${embalajeCat === cat ? 'font-semibold text-text-primary' : 'text-text-secondary'}`}
                    >
                      {cat}
                    </div>
                  ))}
                </div>
                {embalajeCat && config.embalaje[embalajeCat] && (
                  <div className="flex gap-2 flex-wrap">
                    {Object.entries(config.embalaje[embalajeCat]).map(([subId, label]) => (
                      <button
                        key={subId}
                        disabled={!tipoTicket}
                        onClick={() => setEmbalajeSub(subId)}
                        className={`px-3 py-1 rounded-[20px] text-[12px] border transition-colors ${!tipoTicket ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${embalajeSub === subId ? 'bg-brand text-white border-brand' : 'bg-surface-subtle border-border text-text-primary'}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="md:col-span-2 flex flex-col gap-1 mt-1">
              <label className="text-[11px] font-semibold text-text-secondary uppercase tracking-[0.025em]">Comentarios generales</label>
              <textarea 
                value={comentariosGenerales}
                onChange={e => setComentariosGenerales(e.target.value)}
                className="px-2.5 py-1.5 border border-border rounded-md text-[13px] bg-surface-subtle focus:outline-2 focus:outline-brand focus:-outline-offset-1 min-h-[60px] text-text-primary"
                placeholder="Notas adicionales sobre el ticket..."
              />
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-border bg-surface flex justify-end gap-3 relative group flex-shrink-0">
          {!isValid.ok && (
            <div className="absolute right-4 bottom-[60px] hidden group-hover:block w-64 bg-slate-900 text-white text-xs rounded-lg p-3 shadow-lg z-10">
              <p className="font-semibold mb-1 flex items-center gap-1"><AlertCircle size={14}/> Faltan campos requeridos:</p>
              <ul className="list-disc pl-4 space-y-0.5 text-slate-300">
                {isValid.missingFields.map(f => <li key={f}>{f}</li>)}
              </ul>
            </div>
          )}
          
          <button
            onClick={handleSubmit}
            disabled={!isValid.ok || submitting}
            className="px-4 py-2 text-[13px] bg-brand text-white font-semibold rounded-lg hover:opacity-90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
          >
            {submitting ? <Loader2 size={18} className="animate-spin" /> : 'Finalizar Registro de Ticket'}
          </button>
        </div>
      </div>
    </div>
  );
}
