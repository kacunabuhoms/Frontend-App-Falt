import { useState, useEffect, useMemo } from 'react';
import { 
  AppConfig, 
  CampanaItem, 
  CostoCategoria, 
  getConfig, 
  RegistrarTicketInput, 
  registrarTicket,
  actualizarTicket,
  Sucursal,
  Reporte
} from '../../../mocks/mockService';
import { releaseLock, sendHeartbeat, TicketLock, checkLockOwnership } from '../../../services/lockService';
import { captureVideoFrame } from '../../../services/captureService';
import { useHeartbeatStatus } from '../../../app/providers/HeartbeatStatusContext';
import { Loader2, ArrowLeft } from 'lucide-react';
import { Step4FinalizarTicketModal } from './FinalizarModal';
import { MaterialImageModal } from '../../../shared/components/MaterialImageModal';
import { VideoPanel } from './CapturaFotograma/VideoPanel';
import { MaterialsList } from './MaterialsList';
import { LockConflictModal } from './LockConflictModal';
import { FrameCaptureEditor } from './CapturaFotograma/FrameCaptureEditor';
import { MaterialRowData } from './MaterialRow';

interface MaterialState {
  isMissing: boolean;
  missingQty: number;
  comment: string;
}


export function Step3TicketForm({
  campaign,
  branch,
  reporte,
  modo,
  existingTicket,
  lockStartedAt,
  onComplete,
  onBack
}: {
  campaign: CampanaItem;
  branch: Sucursal;
  reporte: Reporte;
  modo: 'crear' | 'editar';
  existingTicket?: RegistrarTicketInput & { id_ticket: number };
  lockStartedAt: number;
  onComplete: () => void;
  onBack: () => void;
}) {
  const [config, setConfig] = useState<AppConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [currentLockStartedAt, setCurrentLockStartedAt] = useState(lockStartedAt);

  const toggleKitIncompletoLock = () => {
    setMotivo(prev => prev === 'KI' ? '' : 'KI');
  };

  // Form State
  const [tipoTicket, setTipoTicket] = useState<'faltante' | 'extra' | null>(null);
  const [motivo, setMotivo] = useState('');
  const [motivoOtros, setMotivoOtros] = useState('');
  const [embalajeCat, setEmbalajeCat] = useState('');
  const [embalajeSub, setEmbalajeSub] = useState('');
  const [costo, setCosto] = useState<CostoCategoria | ''>('');
  const [comentariosGenerales, setComentariosGenerales] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState<{ images: string[]; initialIndex: number } | null>(null);

  const [activeCapture, setActiveCapture] = useState<string | null>(null);
  const [captureCounter, setCaptureCounter] = useState(1);

  const [activeVideoTab, setActiveVideoTab] = useState<string | null>(null);

  const [inicioRevision] = useState(() => new Date().toISOString());
  const { setStatus } = useHeartbeatStatus();
  const [lockConflict, setLockConflict] = useState<TicketLock | null>(null);

  useEffect(() => {
    setStatus('ok');
    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (cancelled) return;
      const result = sendHeartbeat(campaign.campaign_id, String(branch.id_sucursal));
      if (cancelled) return;
      setStatus(result.ok ? 'ok' : 'error');
      const nextDelay = result.ok ? 60000 : 15000;
      timeoutId = setTimeout(tick, nextDelay);
    };

    timeoutId = setTimeout(tick, 60000);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      setStatus('idle');
    };
  }, [campaign.campaign_id, branch.id_sucursal, setStatus]);

  const handleBack = () => {
    releaseLock(campaign.campaign_id, String(branch.id_sucursal));
    onBack();
  };

  const handleCaptureClick = async () => {
    const frame = await captureVideoFrame();
    setActiveCapture(frame);
  };

  const availableVideos = useMemo(() => {
    const idStr = String(branch.id_sucursal);
    let avail = [true, true, true]; // Pre1, Pre2, Cal
    // Deterministic randomness based on last digit for mock
    if (idStr.endsWith('2')) avail = [true, false, true];
    else if (idStr.endsWith('3')) avail = [true, true, false];
    else if (idStr.endsWith('4')) avail = [false, true, true];
    else if (idStr.endsWith('5')) avail = [true, false, false];
    else if (idStr.endsWith('6')) avail = [false, false, true];
    else if (idStr.endsWith('7')) avail = [false, false, false];
    
    return [
      { id: 'precalidad1', label: 'Precalidad 1', url: 'https://www.youtube.com/embed/pNj9bXKGOiI', isAvailable: avail[0] },
      { id: 'precalidad2', label: 'Precalidad 2', url: 'https://www.youtube.com/embed/ElN_4vUvTPs', isAvailable: avail[1] },
      { id: 'calidad', label: 'Calidad', url: 'https://www.youtube.com/embed/Vx7l9RLMNG4', isAvailable: avail[2] },
    ];
  }, [branch.id_sucursal]);

  useEffect(() => {
    const firstAvail = availableVideos.find(v => v.isAvailable);
    setActiveVideoTab(firstAvail ? firstAvail.id : null);
  }, [availableVideos]);

  // Materiales State
  const [matStates, setMatStates] = useState<Record<string, MaterialState>>(() => {
    const initial: Record<string, MaterialState> = {};
    const allSkus = new Set<string>();
    branch.materiales.forEach(m => allSkus.add(m.sku));
    reporte.tickets.forEach(t => allSkus.add(t.sku));
    (existingTicket?.materiales ?? []).forEach(m => allSkus.add(m.sku));
    allSkus.forEach(sku => {
      initial[sku] = { isMissing: false, missingQty: 0, comment: '' };
    });
    return initial;
  });

  const materialesReportados = useMemo(() => {
    return reporte.tickets.map(t => {
      const distribuido = branch.materiales.find(m => m.sku === t.sku);
      return {
        sku: t.sku,
        nombre_material: t.nombre_material,
        cantidad_distribuida: distribuido?.cantidad,
        imagenes: distribuido?.imagenes ?? [],
        esSolicitado: !!distribuido,
      };
    });
  }, [reporte, branch.materiales]);

  const solicitadosNoReportados = useMemo(() => {
    const skusReportados = new Set(materialesReportados.map(m => m.sku));
    return branch.materiales.filter(m => !skusReportados.has(m.sku));
  }, [materialesReportados, branch.materiales]);

  const sortByMissingThenName = <T extends { sku: string; nombre_material: string }>(items: T[]): T[] => {
    return [...items].sort((a, b) => {
      const aMissing = matStates[a.sku]?.isMissing || false;
      const bMissing = matStates[b.sku]?.isMissing || false;
      if (aMissing && !bMissing) return -1;
      if (!aMissing && bMissing) return 1;
      return a.nombre_material.localeCompare(b.nombre_material);
    });
  };

  const sortReportados = (items: typeof materialesReportados) => {
    return [...items].sort((a, b) => {
      if (a.esSolicitado !== b.esSolicitado) return a.esSolicitado ? -1 : 1;
      const aMissing = matStates[a.sku]?.isMissing || false;
      const bMissing = matStates[b.sku]?.isMissing || false;
      if (aMissing && !bMissing) return -1;
      if (!aMissing && bMissing) return 1;
      return a.nombre_material.localeCompare(b.nombre_material);
    });
  };

  const reportadosRowData: MaterialRowData[] = useMemo(() => {
    return sortReportados(materialesReportados).map(m => ({
      sku: m.sku,
      nombre_material: m.nombre_material,
      imagenes: m.imagenes,
      cantidadMostrada: m.cantidad_distribuida ?? 0,
      cantidadMostradaLabel: 'Solicitado',
      maxQty: Number.MAX_SAFE_INTEGER,
      badge: m.esSolicitado ? 'solicitado' : 'no-solicitado',
    }));
  }, [materialesReportados, matStates]);

  const solicitadosNoReportadosRowData: MaterialRowData[] = useMemo(() => {
    return sortByMissingThenName(solicitadosNoReportados).map(m => ({
      sku: m.sku,
      nombre_material: m.nombre_material,
      imagenes: m.imagenes,
      cantidadMostrada: m.cantidad,
      cantidadMostradaLabel: 'Cant. Dist',
      maxQty: m.cantidad,
    }));
  }, [solicitadosNoReportados, matStates]);

  useEffect(() => {
    getConfig().then(c => {
      setConfig(c);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (modo === 'editar' && existingTicket && config) {
      if (existingTicket.materiales && existingTicket.materiales.length > 0) {
        setMatStates(prev => {
          const next = { ...prev };
          existingTicket.materiales.forEach(m => {
            if (next[m.sku]) {
              next[m.sku] = { isMissing: true, missingQty: m.cantidad_faltante, comment: m.comentario || '' };
            }
          });
          return next;
        });
      }

      setTipoTicket(existingTicket.faltante ? 'faltante' : 'extra');
      setCosto(existingTicket.costo || '');
      setComentariosGenerales(existingTicket.comentarios || '');

      let motivoKey = '';
      if (existingTicket.motivo) {
        if (existingTicket.motivo.startsWith('Otros: ')) {
          motivoKey = 'OT';
          setMotivoOtros(existingTicket.motivo.substring(7));
        } else {
          const found = Object.entries(config.motivos).find(([_k, v]) => v === existingTicket.motivo);
          if (found) motivoKey = found[0];
        }
      }
      setMotivo(motivoKey);

      if (existingTicket.tipo_embalaje) {
        let catMatch = '';
        let subMatch = '';
        Object.entries(config.embalaje).forEach(([cat, subs]) => {
          const subFound = Object.entries(subs).find(([_k, v]) => v === existingTicket.tipo_embalaje);
          if (subFound) {
            catMatch = cat;
            subMatch = subFound[0];
          }
        });
        if (!catMatch && Object.keys(config.embalaje).includes(existingTicket.tipo_embalaje)) {
           catMatch = existingTicket.tipo_embalaje;
        }
        setEmbalajeCat(catMatch);
        setEmbalajeSub(subMatch);
      }
    }
  }, [modo, existingTicket, config]);

  const handleMatToggle = (sku: string, checked: boolean) => {
    setMatStates(prev => ({
      ...prev,
      [sku]: { 
        ...prev[sku], 
        isMissing: checked,
        missingQty: checked ? 1 : 0
      }
    }));
  };

  const handleMatQtyChange = (sku: string, qty: number, max: number) => {
    const validQty = Math.min(qty, max);
    if (validQty <= 0) {
      setMatStates(prev => ({
        ...prev,
        [sku]: { ...prev[sku], isMissing: false, missingQty: 0 }
      }));
    } else {
      setMatStates(prev => ({
        ...prev,
        [sku]: { ...prev[sku], isMissing: true, missingQty: validQty }
      }));
    }
  };

  // A diferencia de handleMatQtyChange (botones -/+), esto no desmarca al instante:
  // mientras se escribe a mano, un campo vacío/0 se queda visible en 0 hasta el blur,
  // para no desmarcar el material a media edición cuando se borra para escribir otro número.
  const handleMatQtyInputChange = (sku: string, raw: string, max: number) => {
    const parsed = raw === '' ? 0 : parseInt(raw, 10);
    const validQty = Math.min(Math.max(0, isNaN(parsed) ? 0 : parsed), max);
    setMatStates(prev => ({
      ...prev,
      [sku]: { ...prev[sku], missingQty: validQty }
    }));
  };

  const handleMatQtyBlur = (sku: string) => {
    setMatStates(prev => {
      const s = prev[sku];
      if (s.missingQty <= 0) {
        return { ...prev, [sku]: { ...s, isMissing: false, missingQty: 0 } };
      }
      return prev;
    });
  };

  const handleMatCommentChange = (sku: string, val: string) => {
    setMatStates(prev => ({
      ...prev,
      [sku]: { ...prev[sku], comment: val }
    }));
  };

  const todosLosMateriales = useMemo(() => {
    return [
      ...materialesReportados.map(m => ({ sku: m.sku, maxQty: m.esSolicitado ? (m.cantidad_distribuida ?? 1) : 1 })),
      ...solicitadosNoReportados.map(m => ({ sku: m.sku, maxQty: m.cantidad })),
    ];
  }, [materialesReportados, solicitadosNoReportados]);

  const isCajaCompleta = todosLosMateriales.length > 0 && todosLosMateriales.every(m => matStates[m.sku]?.isMissing);

  const handleCajaCompletaToggle = () => {
    const newState = !isCajaCompleta;
    setMatStates(prev => {
      const next = { ...prev };
      todosLosMateriales.forEach(m => {
        next[m.sku] = { ...next[m.sku], isMissing: newState, missingQty: newState ? m.maxQty : 0 };
      });
      return next;
    });
  };

  // Validation
  const motivosList = useMemo(() => {
    if (!config) return [];
    const entries = Object.entries(config.motivos) as [string, string][];
    const regular = entries.filter(([k]) => k !== 'OT').sort((a, b) => a[1].localeCompare(b[1]));
    const otros = entries.find(([k]) => k === 'OT');
    return otros ? [...regular, otros] : regular;
  }, [config]);

  const embalajeCategories = useMemo(() => {
    if (!config) return [];
    return Object.keys(config.embalaje);
  }, [config]);

  // Auto-select embalaje suboption if only 1
  useEffect(() => {
    if (config && embalajeCat) {
      const subs = Object.keys(config.embalaje[embalajeCat]);
      if (subs.length === 1) {
        setEmbalajeSub(subs[0]);
      } else if (!subs.includes(embalajeSub)) {
        setEmbalajeSub('');
      }
    }
  }, [embalajeCat, config, embalajeSub]);

  const isValid = useMemo(() => {
    const missingFields: string[] = [];
    if (!tipoTicket) missingFields.push('Clasificación de ticket');
    if (!costo) missingFields.push('Costo');
    if (!motivo) missingFields.push('Motivo');
    if (motivo === 'OT' && !motivoOtros.trim()) missingFields.push('Especificar otro motivo');
    if (embalajeCategories.length > 0) {
      if (!embalajeCat) missingFields.push('Categoría de embalaje');
      if (embalajeCat && !embalajeSub) missingFields.push('Subopción de embalaje');
    }
    return { ok: missingFields.length === 0, missingFields };
  }, [tipoTicket, costo, motivo, motivoOtros, embalajeCategories.length, embalajeCat, embalajeSub]);

  const handleSubmit = async () => {
    if (!isValid.ok) return;

    const check = checkLockOwnership(campaign.campaign_id, String(branch.id_sucursal), currentLockStartedAt);
    if (check.ok === false) {
      setLockConflict(check.lock);
      return;
    }
    
    setCurrentLockStartedAt(check.lock.started_at);

    setSubmitting(true);

    const faltantesPayload = [...reportadosRowData, ...solicitadosNoReportadosRowData]
      .filter(m => matStates[m.sku]?.isMissing && (matStates[m.sku]?.missingQty ?? 0) > 0)
      .map(m => ({
        sku: m.sku,
        nombre_material: m.nombre_material,
        cantidad_faltante: matStates[m.sku]?.missingQty ?? 0,
        comentario: motivo === 'KI' ? matStates[m.sku]?.comment : undefined
      }));

    const fechaValidacion = new Date().toISOString();

    const input: RegistrarTicketInput = {
      id_campana: campaign.campaign_id,
      id_sucursal: branch.id_sucursal,
      id_ticket_nest: `REPORTE-${reporte.consecutivo}`,
      inicio_revision: inicioRevision,
      fin_revision: fechaValidacion,
      responsable: 'Usuario sin autenticar',
      motivo: motivo === 'OT' ? `Otros: ${motivoOtros}` : config!.motivos[motivo],
      fecha_resolucion: fechaValidacion,
      faltante: tipoTicket === 'faltante',
      costo: costo as CostoCategoria,
      tipo_embalaje: embalajeSub ? config!.embalaje[embalajeCat][embalajeSub] : embalajeCat,
      comentarios: comentariosGenerales,
      materiales: faltantesPayload
    };

    try {
      if (modo === 'crear') {
        await registrarTicket(input);
      } else {
        await actualizarTicket(existingTicket!.id_ticket, input);
      }
      releaseLock(campaign.campaign_id, String(branch.id_sucursal));
      onComplete();
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !config) {
    return <div className="flex items-center justify-center p-12 text-slate-500"><Loader2 className="animate-spin" /></div>;
  }

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden -m-4 p-4">
      <div className="flex flex-wrap items-center gap-4 mb-4 flex-shrink-0">
        <button onClick={handleBack} className="flex items-center text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
          <ArrowLeft size={16} className="mr-1.5" />
          Cancelar revisión de {branch.nombre}
        </button>
        
        <div className="hidden md:block h-4 w-px bg-border"></div>

        <div className="flex items-center gap-2">
          <span className="text-[14px] font-semibold text-text-primary">
            {campaign.campana}
          </span>
          <span className="px-2 py-0.5 bg-surface-subtle border border-border rounded text-[11px] font-bold text-text-secondary-strong">
            CONS. #{branch.consecutivo_historico}
          </span>
          <span className="text-[12px] text-text-secondary truncate max-w-md ml-1" title={[branch.zona, branch.direccion, branch.colonia, branch.ciudad, branch.estado, branch.codigo_postal].filter(Boolean).join(' • ')}>
            {[branch.zona, branch.direccion, branch.colonia, branch.ciudad, branch.estado, branch.codigo_postal].filter(Boolean).join(' • ')}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-4 flex-1 overflow-hidden">
        
        {/* LEFT COLUMN: Materiales */}
        <MaterialsList
          reportados={reportadosRowData}
          solicitadosNoReportados={solicitadosNoReportadosRowData}
          matStates={matStates}
          isCajaCompleta={isCajaCompleta}
          onCajaCompletaToggle={handleCajaCompletaToggle}
          isKitIncompletoActive={motivo === 'KI'}
          onToggleKitIncompleto={toggleKitIncompletoLock}
          onToggleMaterial={handleMatToggle}
          onQtyChange={handleMatQtyChange}
          onQtyInputChange={handleMatQtyInputChange}
          onQtyBlur={handleMatQtyBlur}
          onCommentChange={handleMatCommentChange}
          showCommentField={motivo === 'KI'}
          onImageExpandedClick={(images, initialIndex) => setModalImages({ images, initialIndex })}
          isModalOpen={isModalOpen}
        />

        {/* RIGHT COLUMN: Video & Actions */}
        <VideoPanel
          availableVideos={availableVideos}
          activeVideoTab={activeVideoTab}
          onSelectVideoTab={setActiveVideoTab}
          onFinalizarClick={() => setIsModalOpen(true)}
          onCaptureClick={handleCaptureClick}
        />
      </div>

      {activeCapture && (
        <FrameCaptureEditor
          imageDataUrl={activeCapture}
          clienteClave={campaign.cliente_clave}
          campana={campaign.campana}
          consecutivo={branch.consecutivo_historico}
          nextCaptureNumber={captureCounter}
          onDownloaded={() => setCaptureCounter(c => c + 1)}
          onClose={() => setActiveCapture(null)}
        />
      )}

      <Step4FinalizarTicketModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        tipoTicket={tipoTicket}
        setTipoTicket={setTipoTicket}
        motivo={motivo}
        setMotivo={setMotivo}
        motivosList={motivosList}
        motivoOtros={motivoOtros}
        setMotivoOtros={setMotivoOtros}
        costo={costo}
        setCosto={setCosto}
        embalajeCategories={embalajeCategories}
        embalajeCat={embalajeCat}
        setEmbalajeCat={setEmbalajeCat}
        embalajeSub={embalajeSub}
        setEmbalajeSub={setEmbalajeSub}
        config={config}
        comentariosGenerales={comentariosGenerales}
        setComentariosGenerales={setComentariosGenerales}
        isValid={isValid}
        handleSubmit={handleSubmit}
        submitting={submitting}
      />

      <MaterialImageModal
        images={modalImages?.images ?? null}
        initialIndex={modalImages?.initialIndex}
        onClose={() => setModalImages(null)}
      />

      <LockConflictModal
        isOpen={!!lockConflict}
        heldBy={lockConflict?.held_by}
        onDiscardAndReturn={() => {
          setLockConflict(null);
          onBack();
        }}
        onReturnToTicket={() => setLockConflict(null)}
      />
    </div>
  );
}
