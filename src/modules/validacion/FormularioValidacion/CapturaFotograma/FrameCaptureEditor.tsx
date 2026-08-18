import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { CaptureCanvas } from './CaptureCanvas';
import { CaptureToolbar } from './CaptureToolbar';
import { Stroke, CropRect, CaptureTool, buildFileName, composeFinalImage } from '../../../../shared/captureExport';

export interface FrameCaptureEditorProps {
  imageDataUrl: string;
  clienteClave: string;
  campana: string;
  consecutivo: string | number;
  nextCaptureNumber: number;
  onDownloaded: () => void;
  onClose: () => void;
}

interface EditorSnapshot {
  strokes: Stroke[];
  cropRect: CropRect | null;
}

const EMPTY_SNAPSHOT: EditorSnapshot = { strokes: [], cropRect: null };

export function FrameCaptureEditor({
  imageDataUrl,
  clienteClave,
  campana,
  consecutivo,
  nextCaptureNumber,
  onDownloaded,
  onClose
}: FrameCaptureEditorProps) {
  const [baseImage, setBaseImage] = useState<HTMLImageElement | null>(null);
  const [history, setHistory] = useState<EditorSnapshot[]>([EMPTY_SNAPSHOT]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [activeTool, setActiveTool] = useState<CaptureTool>('lapiz');
  const [color, setColor] = useState('#DC2626');
  const [thickness, setThickness] = useState(5);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const current = history[historyIndex];
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  useEffect(() => {
    const img = new Image();
    img.onload = () => setBaseImage(img);
    img.src = imageDataUrl;
  }, [imageDataUrl]);

  const pushSnapshot = (next: EditorSnapshot) => {
    setHistory(prev => [...prev.slice(0, historyIndex + 1), next]);
    setHistoryIndex(prev => prev + 1);
    setErrorMessage(null);
  };

  const handleStrokeComplete = (stroke: Stroke) => {
    pushSnapshot({ strokes: [...current.strokes, stroke], cropRect: current.cropRect });
  };

  const handleCropComplete = (rect: CropRect) => {
    pushSnapshot({ strokes: current.strokes, cropRect: rect });
  };

  const handleRemoveCrop = () => {
    pushSnapshot({ strokes: current.strokes, cropRect: null });
  };

  const handleUndo = () => {
    if (canUndo) setHistoryIndex(i => i - 1);
  };

  const handleRedo = () => {
    if (canRedo) setHistoryIndex(i => i + 1);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!e.ctrlKey) return;
      if (e.key === 'z' || e.key === 'Z') {
        e.preventDefault();
        handleUndo();
      } else if (e.key === 'y' || e.key === 'Y') {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [canUndo, canRedo, historyIndex]);

  const handleDownload = async () => {
    if (!baseImage) return;
    try {
      const blob = await composeFinalImage(baseImage, current.strokes, current.cropRect);
      const fileName = buildFileName(clienteClave, campana, consecutivo, nextCaptureNumber);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      onDownloaded();
      setErrorMessage(null);
    } catch (err) {
      console.error(err);
      setErrorMessage('No se pudo descargar la captura.');
    }
  };

  const handleCopy = async () => {
    if (!baseImage) return;
    try {
      const blob = await composeFinalImage(baseImage, current.strokes, current.cropRect);
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      setErrorMessage(null);
    } catch (err) {
      console.error(err);
      setErrorMessage('No se pudo copiar al portapapeles. Usa "Descargar" en su lugar.');
    }
  };

  const toolbarProps = {
    activeTool,
    onToolChange: setActiveTool,
    color,
    onColorChange: setColor,
    thickness,
    onThicknessChange: setThickness,
    hasCropRect: current.cropRect !== null,
    onRemoveCrop: handleRemoveCrop,
    canUndo,
    canRedo,
    onUndo: handleUndo,
    onRedo: handleRedo,
    onDiscard: onClose,
    onDownload: handleDownload,
    onCopy: handleCopy,
    errorMessage
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col">
      <div className="flex items-center justify-between px-4 py-2 flex-shrink-0">
        <span className="text-white text-[13px] font-semibold">Editar captura</span>
        <button
          onClick={onClose}
          className="p-2 rounded-full text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X size={20} />
        </button>
      </div>

      <CaptureToolbar {...toolbarProps} />

      <div className="flex-1 flex items-center justify-center overflow-auto p-4">
        {baseImage && (
          <CaptureCanvas
            baseImage={baseImage}
            strokes={current.strokes}
            cropRect={current.cropRect}
            activeTool={activeTool}
            color={color}
            thickness={thickness}
            onStrokeComplete={handleStrokeComplete}
            onCropComplete={handleCropComplete}
          />
        )}
      </div>
    </div>
  );
}
