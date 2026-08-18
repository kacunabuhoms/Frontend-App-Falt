interface TemaPreviewPanelProps {
  temaId: string | null;
}

export function TemaPreviewPanel({ temaId }: TemaPreviewPanelProps) {
  if (!temaId) {
    return (
      <div className="text-[12px] text-text-secondary italic">
        Elige un tema de la lista para ver cómo se ve.
      </div>
    );
  }

  return (
    <div data-theme={temaId} className="bg-surface p-4 rounded-lg border border-border space-y-4 w-full max-w-sm">
      <div className="flex h-28 rounded-md overflow-hidden border border-border">
        <div className="w-12 bg-sidebar flex flex-col items-center py-2 gap-2">
          <div className="w-5 h-5 rounded bg-brand" />
          <div className="w-5 h-5 rounded bg-white/20" />
          <div className="w-5 h-5 rounded bg-white/20" />
        </div>
        <div className="flex-1 flex flex-col">
          <div className="h-8 bg-surface-subtle border-b border-border flex items-center px-3">
            <span className="text-[11px] font-semibold text-text-primary">App de Faltantes</span>
          </div>
          <div className="flex-1 bg-surface p-2">
            <div className="h-2.5 w-2/3 rounded bg-text-muted/40 mb-1.5" />
            <div className="h-2.5 w-1/2 rounded bg-text-muted/30" />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" className="px-3 py-1.5 rounded-md text-[12px] font-medium bg-brand hover:bg-brand-hover text-white">
          Botón principal
        </button>
        <button type="button" className="px-3 py-1.5 rounded-md text-[12px] font-medium border border-border text-text-primary">
          Botón secundario
        </button>
        <button type="button" className="px-3 py-1.5 rounded-md text-[12px] font-medium border border-brand text-brand bg-brand/10">
          Seleccionado
        </button>
      </div>

      <div className="bg-surface-subtle rounded-md border border-border p-3">
        <div className="text-[13px] font-semibold text-text-primary">Título de ejemplo</div>
        <div className="text-[12px] text-text-secondary mt-0.5">Texto secundario describiendo algo relevante.</div>
        <div className="text-[11px] text-text-muted mt-0.5">Nota muted, menos importante.</div>
      </div>

      <div className="bg-surface rounded-md border border-border p-2 space-y-1.5">
        <div className="bg-surface-subtle rounded border border-border px-2.5 py-1.5 text-[12px] text-text-primary">
          Fila normal
        </div>
        <div className="bg-row-expanded rounded border border-border px-2.5 py-1.5 text-[12px] text-text-primary">
          Fila expandida
        </div>
      </div>
    </div>
  );
}
