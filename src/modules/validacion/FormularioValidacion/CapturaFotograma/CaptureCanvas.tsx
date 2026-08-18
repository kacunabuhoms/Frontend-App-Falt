import { useRef, useState, useEffect, MouseEvent } from 'react';
import { Stroke, CropRect, CaptureTool, drawStroke, Point } from '../../../../shared/captureExport';

export interface CaptureCanvasProps {
  baseImage: HTMLImageElement;
  strokes: Stroke[];
  cropRect: CropRect | null;
  activeTool: CaptureTool;
  color: string;
  thickness: number;
  onStrokeComplete: (stroke: Stroke) => void;
  onCropComplete: (rect: CropRect) => void;
}

export function CaptureCanvas({
  baseImage,
  strokes,
  cropRect,
  activeTool,
  color,
  thickness,
  onStrokeComplete,
  onCropComplete
}: CaptureCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [livePoints, setLivePoints] = useState<Point[]>([]);
  const [liveRectStart, setLiveRectStart] = useState<Point | null>(null);
  const [liveRectEnd, setLiveRectEnd] = useState<Point | null>(null);

  const width = baseImage.naturalWidth;
  const height = baseImage.naturalHeight;

  const getCanvasCoords = (e: MouseEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  const drawCropShading = (ctx: CanvasRenderingContext2D, rect: CropRect) => {
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, 0, width, rect.y); // banda superior
    ctx.fillRect(0, rect.y + rect.h, width, height - (rect.y + rect.h)); // banda inferior
    ctx.fillRect(0, rect.y, rect.x, rect.h); // banda izquierda
    ctx.fillRect(rect.x + rect.w, rect.y, width - (rect.x + rect.w), rect.h); // banda derecha
  };

  const render = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(baseImage, 0, 0, width, height);
    strokes.forEach(s => drawStroke(ctx, s));

    if (isDrawing && activeTool === 'lapiz' && livePoints.length > 0) {
      drawStroke(ctx, { tool: 'lapiz', color, thickness, points: livePoints });
    }
    if (isDrawing && (activeTool === 'cuadrado' || activeTool === 'circulo') && liveRectStart && liveRectEnd) {
      drawStroke(ctx, { tool: activeTool, color, thickness, start: liveRectStart, end: liveRectEnd });
    }

    const liveCropRect = isDrawing && activeTool === 'recorte' && liveRectStart && liveRectEnd
      ? {
          x: Math.min(liveRectStart.x, liveRectEnd.x),
          y: Math.min(liveRectStart.y, liveRectEnd.y),
          w: Math.abs(liveRectEnd.x - liveRectStart.x),
          h: Math.abs(liveRectEnd.y - liveRectStart.y)
        }
      : null;

    const shadingRect = liveCropRect ?? cropRect;
    if (shadingRect) {
      drawCropShading(ctx, shadingRect);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(shadingRect.x, shadingRect.y, shadingRect.w, shadingRect.h);
      ctx.setLineDash([]);
    }
  };

  useEffect(render);

  const handleMouseDown = (e: MouseEvent<HTMLCanvasElement>) => {
    const point = getCanvasCoords(e);
    setIsDrawing(true);
    if (activeTool === 'lapiz') {
      setLivePoints([point]);
    } else {
      setLiveRectStart(point);
      setLiveRectEnd(point);
    }
  };

  const handleMouseMove = (e: MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const point = getCanvasCoords(e);
    if (activeTool === 'lapiz') {
      setLivePoints(prev => [...prev, point]);
    } else {
      setLiveRectEnd(point);
    }
  };

  const handleMouseUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);

    if (activeTool === 'lapiz') {
      if (livePoints.length >= 2) {
        onStrokeComplete({ tool: 'lapiz', color, thickness, points: livePoints });
      }
      setLivePoints([]);
      return;
    }

    if (!liveRectStart || !liveRectEnd) return;

    if (activeTool === 'recorte') {
      const rect: CropRect = {
        x: Math.min(liveRectStart.x, liveRectEnd.x),
        y: Math.min(liveRectStart.y, liveRectEnd.y),
        w: Math.abs(liveRectEnd.x - liveRectStart.x),
        h: Math.abs(liveRectEnd.y - liveRectStart.y)
      };
      if (rect.w > 4 && rect.h > 4) {
        onCropComplete(rect);
      }
    } else {
      onStrokeComplete({ tool: activeTool, color, thickness, start: liveRectStart, end: liveRectEnd });
    }
    setLiveRectStart(null);
    setLiveRectEnd(null);
  };

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className="max-w-full max-h-full w-auto h-auto cursor-crosshair"
      style={{ imageRendering: 'auto' }}
    />
  );
}
