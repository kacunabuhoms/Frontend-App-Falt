import { useState, useEffect } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { MaterialRow, MaterialRowData } from './MaterialRow';

interface MaterialState {
  isMissing: boolean;
  missingQty: number;
  comment: string;
}

export interface SolicitadosNoReportadosPanelProps {
  materials: MaterialRowData[];
  matStates: Record<string, MaterialState>;
  matchCount: number | null;
  forceExpand: boolean;
  onToggleMaterial: (sku: string, checked: boolean) => void;
  onQtyChange: (sku: string, qty: number, max: number) => void;
  onQtyInputChange: (sku: string, raw: string, max: number) => void;
  onQtyBlur: (sku: string) => void;
  onCommentChange: (sku: string, val: string) => void;
  showCommentField: boolean;
  onImageExpandedClick: (images: string[], initialIndex: number) => void;
}

export function SolicitadosNoReportadosPanel({
  materials,
  matStates,
  matchCount,
  forceExpand,
  onToggleMaterial,
  onQtyChange,
  onQtyInputChange,
  onQtyBlur,
  onCommentChange,
  showCommentField,
  onImageExpandedClick
}: SolicitadosNoReportadosPanelProps) {
  const [expanded, setExpanded] = useState(false);
  const [expandedImageSku, setExpandedImageSku] = useState<string | null>(null);
  const [expandedImageIndex, setExpandedImageIndex] = useState<Record<string, number>>({});

  useEffect(() => {
    if (forceExpand) {
      setExpanded(true);
    }
  }, [forceExpand]);

  const countLabel = matchCount !== null ? `${matchCount} de ${materials.length} coinciden` : `${materials.length}`;

  return (
    <div
      className="border-t border-border flex-shrink-0 flex flex-col"
      style={expanded ? { maxHeight: '45%' } : undefined}
    >
      <button
        type="button"
        onClick={() => setExpanded(prev => !prev)}
        className="p-3 bg-surface flex items-center gap-2 text-[11px] font-semibold text-text-secondary uppercase tracking-[0.025em] cursor-pointer hover:bg-surface-subtle transition-colors flex-shrink-0"
      >
        {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        Solicitados no reportados ({countLabel})
      </button>

      {expanded && (
        <div className="flex-1 overflow-y-auto min-h-0 no-scrollbar">
          {materials.length === 0 ? (
            <div className="p-3 text-[12px] text-text-muted">No hay materiales solicitados sin reportar.</div>
          ) : (
            materials.map(mat => (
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
      )}
    </div>
  );
}
