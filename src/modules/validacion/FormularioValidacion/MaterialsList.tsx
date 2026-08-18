import { useState, useEffect } from 'react';
import { MaterialRow, MaterialRowData } from './MaterialRow';
import { SolicitadosNoReportadosPanel } from './SolicitadosNoReportadosPanel';

interface MaterialState {
  isMissing: boolean;
  missingQty: number;
  comment: string;
}

interface MaterialsListProps {
  reportados: MaterialRowData[];
  solicitadosNoReportados: MaterialRowData[];
  matStates: Record<string, MaterialState>;
  isCajaCompleta: boolean;
  onCajaCompletaToggle: () => void;
  isKitIncompletoActive: boolean;
  onToggleKitIncompleto: () => void;
  onToggleMaterial: (sku: string, checked: boolean) => void;
  onQtyChange: (sku: string, qty: number, max: number) => void;
  onQtyInputChange: (sku: string, raw: string, max: number) => void;
  onQtyBlur: (sku: string) => void;
  onCommentChange: (sku: string, val: string) => void;
  showCommentField: boolean;
  onImageExpandedClick: (images: string[], initialIndex: number) => void;
  isModalOpen: boolean;
}

export function MaterialsList({
  reportados,
  solicitadosNoReportados,
  matStates,
  isCajaCompleta,
  onCajaCompletaToggle,
  isKitIncompletoActive,
  onToggleKitIncompleto,
  onToggleMaterial,
  onQtyChange,
  onQtyInputChange,
  onQtyBlur,
  onCommentChange,
  showCommentField,
  onImageExpandedClick,
  isModalOpen
}: MaterialsListProps) {
  const [expandedImageSku, setExpandedImageSku] = useState<string | null>(null);
  const [expandedImageIndex, setExpandedImageIndex] = useState<Record<string, number>>({});
  const [filterText, setFilterText] = useState('');

  useEffect(() => {
    if (isModalOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const active = document.activeElement;
      const isEditable = active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement;
      if (isEditable) return;

      if (e.key === 'Escape') {
        setFilterText('');
        return;
      }
      if (e.key === 'Backspace') {
        setFilterText(prev => prev.slice(0, -1));
        e.preventDefault();
        return;
      }
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        setFilterText(prev => prev + e.key);
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen]);

  const filterActive = filterText.trim().length > 0;
  const filteredReportados = filterActive
    ? reportados.filter(m => m.nombre_material.toLowerCase().includes(filterText.toLowerCase()))
    : reportados;
  const filteredSolicitadosNoReportados = filterActive
    ? solicitadosNoReportados.filter(m => m.nombre_material.toLowerCase().includes(filterText.toLowerCase()))
    : solicitadosNoReportados;
  const noReportadosMatchCount = filterActive ? filteredSolicitadosNoReportados.length : null;
  const forceExpandPanel = filteredReportados.length === 0;

  return (
    <div className="bg-surface-subtle border border-border rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.05)] flex flex-col overflow-hidden">
      <div className="p-3 border-b border-border bg-surface flex justify-between items-center flex-shrink-0">
        <div className="flex flex-col">
          <span className="text-[11px] font-semibold text-text-secondary uppercase tracking-[0.025em]">
            {filterActive
              ? `Materiales reportados (${filteredReportados.length} de ${reportados.length} coinciden)`
              : `Materiales reportados (${reportados.length})`}
          </span>
          {filterActive && (
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-brand font-medium">Filtrando: "{filterText}"</span>
              <span className="text-[10px] text-text-muted">— Esc para limpiar el filtro</span>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={onToggleKitIncompleto}
            className={`px-2.5 py-1 rounded-[20px] text-[12px] border transition-colors cursor-pointer ${
              isKitIncompletoActive
                ? 'bg-brand text-white border-brand'
                : 'bg-surface-subtle border-border text-text-primary'
            }`}
          >
            Kit incompleto
          </button>
          <button
            onClick={onCajaCompletaToggle}
            className={`px-2.5 py-1 rounded-[20px] text-[12px] border transition-colors cursor-pointer ${
              isCajaCompleta
                ? 'bg-brand text-white border-brand'
                : 'bg-surface-subtle border-border text-text-primary'
            }`}
          >
            Caja completa
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0 no-scrollbar">
        {filteredReportados.length === 0 ? (
          <div className="p-4 text-[12px] text-[#94A3B8]">
            {filterActive
              ? `No hay materiales que coincidan con "${filterText}".`
              : 'Este ticket no tiene materiales reportados por Nest.'}
          </div>
        ) : (
          filteredReportados.map(mat => (
            <MaterialRow
              key={mat.sku}
              material={mat}
              state={matStates[mat.sku]}
              isExpanded={expandedImageSku === mat.sku}
              expandedIndex={expandedImageIndex[mat.sku] ?? 0}
              onToggleExpand={() => setExpandedImageSku(prev => prev === mat.sku ? null : mat.sku)}
              onChangeExpandedIndex={(index) => setExpandedImageIndex(prev => ({ ...prev, [mat.sku]: index }))}
              onToggleMaterial={onToggleMaterial}
              onQtyChange={onQtyChange}
              onQtyInputChange={onQtyInputChange}
              onQtyBlur={onQtyBlur}
              onCommentChange={onCommentChange}
              showCommentField={showCommentField}
              onImageExpandedClick={onImageExpandedClick}
            />
          ))
        )}
      </div>

      <SolicitadosNoReportadosPanel
        materials={filteredSolicitadosNoReportados}
        matStates={matStates}
        matchCount={noReportadosMatchCount}
        forceExpand={forceExpandPanel}
        onToggleMaterial={onToggleMaterial}
        onQtyChange={onQtyChange}
        onQtyInputChange={onQtyInputChange}
        onQtyBlur={onQtyBlur}
        onCommentChange={onCommentChange}
        showCommentField={showCommentField}
        onImageExpandedClick={onImageExpandedClick}
      />
    </div>
  );
}
