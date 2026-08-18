import { Image as ImageIcon, X, Trash2 } from 'lucide-react';

interface MaterialState {
  isMissing: boolean;
  missingQty: number;
  comment: string;
}

export interface MaterialRowData {
  sku: string;
  nombre_material: string;
  imagenes: string[];
  cantidadMostrada: number;
  cantidadMostradaLabel: string;
  maxQty: number;
  badge?: 'solicitado' | 'no-solicitado';
}

export interface MaterialRowProps {
  material: MaterialRowData;
  state: MaterialState;
  isExpanded: boolean;
  expandedIndex: number;
  onToggleExpand: () => void;
  onChangeExpandedIndex: (index: number) => void;
  onToggleMaterial: (sku: string, checked: boolean) => void;
  onQtyChange: (sku: string, qty: number, max: number) => void;
  onQtyInputChange: (sku: string, raw: string, max: number) => void;
  onQtyBlur: (sku: string) => void;
  onCommentChange: (sku: string, val: string) => void;
  showCommentField: boolean;
  onImageExpandedClick: (images: string[], initialIndex: number) => void;
}

export function MaterialRow({
  material: mat,
  state: s,
  isExpanded,
  expandedIndex,
  onToggleExpand,
  onChangeExpandedIndex,
  onToggleMaterial,
  onQtyChange,
  onQtyInputChange,
  onQtyBlur,
  onCommentChange,
  showCommentField,
  onImageExpandedClick
}: MaterialRowProps) {
  return (
    <div
      onClick={() => !s.isMissing && onToggleMaterial(mat.sku, true)}
      className={`border-b border-border flex flex-col transition-colors ${!s.isMissing ? 'cursor-pointer hover:bg-surface' : ''} ${s.isMissing ? 'bg-red-500/10' : 'bg-surface-subtle'}`}
    >
      <div className="px-3 py-2 flex items-center gap-3">
        {mat.imagenes && mat.imagenes.length > 0 ? (
          <div
            className="w-14 h-14 rounded overflow-hidden flex-shrink-0 cursor-pointer border border-border hover:opacity-80 transition-opacity relative"
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand();
            }}
          >
            <img src={mat.imagenes[0]} alt={mat.nombre_material} className="w-full h-full object-cover" />
            {mat.imagenes.length > 1 && (
              <div className="absolute bottom-0.5 right-0.5 bg-black/60 text-white text-[9px] rounded px-1">
                {mat.imagenes.length}
              </div>
            )}
          </div>
        ) : (
          <div className="w-14 h-14 rounded bg-surface flex-shrink-0 border border-border flex items-center justify-center text-text-muted">
            <ImageIcon size={20} />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-[13px] text-text-primary truncate" title={mat.nombre_material}>
            {mat.nombre_material}
          </div>
          <div className="text-[11px] text-text-secondary flex items-center gap-1.5 flex-wrap">
            <span>
              SKU: {mat.sku} • {mat.cantidadMostradaLabel}: {mat.cantidadMostrada}
            </span>
            {mat.badge && (
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                  mat.badge === 'solicitado' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}
              >
                {mat.badge === 'solicitado' ? 'Solicitado' : 'No solicitado'}
              </span>
            )}
          </div>

          {s.isMissing && showCommentField && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Comentario sobre este material..."
                value={s.comment}
                onChange={e => onCommentChange(mat.sku, e.target.value)}
                onClick={e => e.stopPropagation()}
                className="w-full px-2.5 py-1.5 border border-border rounded-md text-[13px] bg-surface-subtle focus:outline-2 focus:outline-brand focus:-outline-offset-1"
              />
            </div>
          )}
        </div>
        {s.isMissing && (
          <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
            <div className="flex items-center border border-border rounded-md overflow-hidden w-fit bg-surface-subtle shadow-sm">
              <button type="button" onClick={() => onQtyChange(mat.sku, s.missingQty - 1, mat.maxQty)} className="px-2.5 py-1 bg-stepper-decrease text-white border-none cursor-pointer">-</button>
              <input
                type="number"
                value={s.missingQty === 0 ? '' : s.missingQty}
                onChange={e => onQtyInputChange(mat.sku, e.target.value, mat.maxQty)}
                onBlur={() => onQtyBlur(mat.sku)}
                className="w-8 text-center text-[12px] border-none py-1 focus:outline-none bg-surface-subtle text-text-primary [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button type="button" onClick={() => onQtyChange(mat.sku, s.missingQty + 1, mat.maxQty)} className="px-2.5 py-1 bg-stepper-increase text-white border-none cursor-pointer">+</button>
            </div>
            <button
              type="button"
              onClick={() => onToggleMaterial(mat.sku, false)}
              className="p-1.5 text-red-500 hover:bg-red-100 rounded-md transition-colors flex-shrink-0 cursor-pointer"
              title="Desmarcar"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      {isExpanded && mat.imagenes && mat.imagenes.length > 0 && (
        <div className="px-3 pb-3" onClick={e => e.stopPropagation()}>
          <div className="relative rounded-lg overflow-hidden border border-border bg-surface-subtle group">
            <button
              onClick={onToggleExpand}
              className="absolute top-2 right-2 bg-black/50 text-white hover:bg-black/80 p-1.5 rounded-full cursor-pointer transition-colors z-10"
            >
              <X size={16} />
            </button>

            {mat.imagenes.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onChangeExpandedIndex(expandedIndex === 0 ? mat.imagenes.length - 1 : expandedIndex - 1);
                  }}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/80 p-1.5 rounded-full cursor-pointer transition-colors z-10 opacity-0 group-hover:opacity-100"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onChangeExpandedIndex(expandedIndex === mat.imagenes.length - 1 ? 0 : expandedIndex + 1);
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/80 p-1.5 rounded-full cursor-pointer transition-colors z-10 opacity-0 group-hover:opacity-100"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/60 text-white text-[11px] rounded-full px-2 py-0.5 pointer-events-none">
                  {expandedIndex + 1} / {mat.imagenes.length}
                </div>
              </>
            )}

            <img
              src={mat.imagenes[expandedIndex]}
              alt={mat.nombre_material}
              className="w-full h-48 object-contain cursor-pointer hover:opacity-90 transition-opacity bg-surface"
              onClick={() => onImageExpandedClick(mat.imagenes, expandedIndex)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
