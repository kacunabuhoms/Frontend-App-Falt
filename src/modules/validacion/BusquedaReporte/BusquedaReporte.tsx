import { useState } from 'react';
import { ArrowLeft, Loader2, AlertTriangle } from 'lucide-react';
import {
  CampanaItem,
  Reporte,
  Sucursal,
  getSucursales,
  getReporte,
  getTickets
} from '../../../mocks/mockService';
import { tryAcquireLock, TicketLock } from '../../../services/lockService';
import { TicketCollisionModal } from './ReporteCollisionModal';

export interface Step2ReportSearchProps {
  campaign: CampanaItem;
  onReporteSelect: (args: { reporte: Reporte; branch: Sucursal; lockStartedAt: number }) => void;
  onBack: () => void;
}

export function Step2ReportSearch({ campaign, onReporteSelect, onBack }: Step2ReportSearchProps) {
  const [consecutivoInput, setConsecutivoInput] = useState('');
  const [farmIdInput, setFarmIdInput] = useState('');
  const [searching, setSearching] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [collisionLock, setCollisionLock] = useState<TicketLock | null>(null);

  const resetMessages = () => {
    setErrorMsg(null);
    setBlocked(false);
  };

  const handleBuscar = async () => {
    resetMessages();
    const consecutivoTrim = consecutivoInput.trim();
    const farmIdTrim = farmIdInput.trim();

    if (!consecutivoTrim && !farmIdTrim) {
      setErrorMsg('Ingresa un Consecutivo o un FarmID.');
      return;
    }

    setSearching(true);

    try {
      const idCampana = campaign.campaign_id;
      let branch: Sucursal | undefined;
      let reporte: Reporte | null = null;

      if (consecutivoTrim) {
        const consecutivoNum = parseInt(consecutivoTrim, 10);
        if (isNaN(consecutivoNum)) {
          setErrorMsg('El Consecutivo debe ser un número.');
          return;
        }
        const [sucResult, reporteResult] = await Promise.all([
          getSucursales(idCampana, { consecutivo: consecutivoNum }),
          getReporte(idCampana, consecutivoNum)
        ]);
        branch = sucResult.sucursales[0];
        reporte = reporteResult;
      } else {
        const sucResult = await getSucursales(idCampana, { farmId: farmIdTrim });
        branch = sucResult.sucursales[0];
        if (branch) {
          reporte = await getReporte(idCampana, branch.consecutivo_historico);
        }
      }

      if (!branch || !reporte) {
        setErrorMsg('No se encontró ningún reporte con ese dato para esta campaña.');
        return;
      }

      // Interino: el submit de Step3TicketForm todavía escribe en ticketsDb (vía registrarTicket), no en
      // registrosDb (vía registrarValidacion) — ese swap es del sub-proyecto 3. Hasta entonces, "ya
      // validado" se checa contra ticketsDb para que el bloqueo funcione con el dato que sí se escribe hoy.
      const ticketsExistentes = await getTickets(idCampana);
      const yaValidado = ticketsExistentes.some(t => t.id_sucursal === branch.id_sucursal);
      if (yaValidado) {
        setBlocked(true);
        return;
      }

      const lockResult = tryAcquireLock(idCampana, String(branch.id_sucursal));
      if (lockResult.ok === false) {
        setCollisionLock(lockResult.lock);
        return;
      }

      onReporteSelect({ reporte, branch, lockStartedAt: lockResult.lock.started_at });
    } finally {
      setSearching(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleBuscar();
    }
  };

  return (
    <div className="flex flex-col h-full bg-surface">
      <div className="bg-surface border-b border-border px-6 py-4 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-surface-subtle rounded-lg transition-colors text-text-secondary"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-text-primary">Buscar reporte</h1>
            <p className="text-[13px] text-text-secondary mt-0.5">{campaign.campana}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-start justify-center pt-16">
        <div className="w-full max-w-sm bg-surface-subtle border border-border rounded-xl p-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold text-text-secondary uppercase tracking-[0.025em]">Consecutivo</label>
            <input
              type="text"
              value={consecutivoInput}
              onChange={e => { setConsecutivoInput(e.target.value); resetMessages(); }}
              onKeyDown={handleKeyDown}
              placeholder="Ej. 1042"
              className="px-2.5 py-1.5 border border-border rounded-md text-[13px] bg-surface focus:outline-2 focus:outline-brand focus:-outline-offset-1 text-text-primary"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-border" />
            <span className="text-[11px] font-semibold text-text-secondary uppercase">o</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold text-text-secondary uppercase tracking-[0.025em]">FarmID</label>
            <input
              type="text"
              value={farmIdInput}
              onChange={e => { setFarmIdInput(e.target.value); resetMessages(); }}
              onKeyDown={handleKeyDown}
              placeholder="Ej. FARM-00123"
              className="px-2.5 py-1.5 border border-border rounded-md text-[13px] bg-surface focus:outline-2 focus:outline-brand focus:-outline-offset-1 text-text-primary"
            />
          </div>

          {errorMsg && (
            <p className="text-[13px] text-red-500">{errorMsg}</p>
          )}

          {blocked && (
            <div className="flex items-start gap-2 bg-amber-500/10 border border-amber-500/30 rounded-lg p-3">
              <AlertTriangle size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-[13px] text-amber-700">
                Este reporte ya fue validado — la edición estará disponible próximamente.
              </p>
            </div>
          )}

          <button
            onClick={handleBuscar}
            disabled={searching}
            className="mt-2 px-4 py-2.5 bg-brand text-white rounded-lg text-[13px] font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {searching ? <Loader2 size={16} className="animate-spin" /> : null}
            Buscar
          </button>
        </div>
      </div>

      <TicketCollisionModal
        lock={collisionLock}
        onClose={() => setCollisionLock(null)}
      />
    </div>
  );
}
