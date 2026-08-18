import { Pencil, Square, Circle, Crop, Undo2, Redo2, Trash2, Download, Copy } from 'lucide-react';
import { CaptureTool } from '../../../../shared/captureExport';

export interface CaptureToolbarProps {
  activeTool: CaptureTool;
  onToolChange: (tool: CaptureTool) => void;
  color: string;
  onColorChange: (color: string) => void;
  thickness: number;
  onThicknessChange: (thickness: number) => void;
  hasCropRect: boolean;
  onRemoveCrop: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onDiscard: () => void;
  onDownload: () => void;
  onCopy: () => void;
  errorMessage: string | null;
}

const COLORS = ['#DC2626', '#F59E0B', '#10B981', '#2563EB', '#000000', '#FFFFFF'];
const THICKNESSES = [2, 5, 10];

const TOOLS: { id: CaptureTool; label: string; Icon: typeof Pencil }[] = [
  { id: 'lapiz', label: 'Lápiz', Icon: Pencil },
  { id: 'cuadrado', label: 'Cuadrado', Icon: Square },
  { id: 'circulo', label: 'Círculo', Icon: Circle },
  { id: 'recorte', label: 'Recorte', Icon: Crop }
];

export function CaptureToolbar({
  activeTool,
  onToolChange,
  color,
  onColorChange,
  thickness,
  onThicknessChange,
  hasCropRect,
  onRemoveCrop,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onDiscard,
  onDownload,
  onCopy,
  errorMessage
}: CaptureToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-4 bg-[#18181B] px-4 py-3 flex-shrink-0 flex-wrap">
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-1 bg-[#27272A] p-1 rounded-lg">
          {TOOLS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => onToolChange(id)}
              title={label}
              className={`p-2 rounded-md transition-colors cursor-pointer ${
                activeTool === id ? 'bg-white text-black' : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Icon size={18} />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {COLORS.map(c => (
            <button
              key={c}
              onClick={() => onColorChange(c)}
              title={c}
              className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                color === c ? 'border-white' : 'border-transparent'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {THICKNESSES.map(t => (
            <button
              key={t}
              onClick={() => onThicknessChange(t)}
              title={`Grosor ${t}px`}
              className={`w-8 h-8 flex items-center justify-center rounded-md cursor-pointer ${
                thickness === t ? 'bg-white/20' : 'hover:bg-white/10'
              }`}
            >
              <span
                className="rounded-full bg-white"
                style={{ width: t, height: t }}
              />
            </button>
          ))}
        </div>

        {hasCropRect && (
          <button
            onClick={onRemoveCrop}
            className="text-[12px] text-slate-300 hover:text-white underline cursor-pointer"
          >
            Quitar recorte
          </button>
        )}

        <div className="flex items-center gap-1">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            title="Deshacer (Ctrl+Z)"
            className="p-2 rounded-md text-slate-300 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <Undo2 size={18} />
          </button>
          <button
            onClick={onRedo}
            disabled={!canRedo}
            title="Rehacer (Ctrl+Y)"
            className="p-2 rounded-md text-slate-300 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <Redo2 size={18} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {errorMessage && (
          <span className="text-[12px] text-red-400 mr-2">{errorMessage}</span>
        )}
        <button
          onClick={onDiscard}
          className="flex items-center gap-1.5 px-3 py-2 text-[13px] font-semibold text-slate-300 hover:text-white cursor-pointer"
        >
          <Trash2 size={16} /> Descartar
        </button>
        <button
          onClick={onCopy}
          className="flex items-center gap-1.5 px-3 py-2 text-[13px] font-semibold bg-[#27272A] text-white rounded-lg hover:bg-[#3F3F46] cursor-pointer"
        >
          <Copy size={16} /> Copiar
        </button>
        <button
          onClick={onDownload}
          className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold bg-[#7C3AED] text-white rounded-lg hover:opacity-90 cursor-pointer"
        >
          <Download size={16} /> Descargar
        </button>
      </div>
    </div>
  );
}
