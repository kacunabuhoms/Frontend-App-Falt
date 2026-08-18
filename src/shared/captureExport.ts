export interface Point {
  x: number;
  y: number;
}

export type Stroke =
  | { tool: 'lapiz'; color: string; thickness: number; points: Point[] }
  | { tool: 'cuadrado' | 'circulo'; color: string; thickness: number; start: Point; end: Point };

export interface CropRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type CaptureTool = 'lapiz' | 'cuadrado' | 'circulo' | 'recorte';

export function drawStroke(ctx: CanvasRenderingContext2D, stroke: Stroke): void {
  ctx.strokeStyle = stroke.color;
  ctx.lineWidth = stroke.thickness;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (stroke.tool === 'lapiz') {
    if (stroke.points.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
    for (let i = 1; i < stroke.points.length; i++) {
      ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
    }
    ctx.stroke();
    return;
  }

  if (stroke.tool === 'cuadrado') {
    const x = Math.min(stroke.start.x, stroke.end.x);
    const y = Math.min(stroke.start.y, stroke.end.y);
    const w = Math.abs(stroke.end.x - stroke.start.x);
    const h = Math.abs(stroke.end.y - stroke.start.y);
    ctx.strokeRect(x, y, w, h);
    return;
  }

  // circulo (en realidad una elipse acotada al rectángulo start/end, como en la mayoría de editores tipo Paint)
  const cx = (stroke.start.x + stroke.end.x) / 2;
  const cy = (stroke.start.y + stroke.end.y) / 2;
  const rx = Math.abs(stroke.end.x - stroke.start.x) / 2;
  const ry = Math.abs(stroke.end.y - stroke.start.y) / 2;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();
}

export function buildFileName(
  clienteClave: string,
  campana: string,
  consecutivo: string | number,
  n: number
): string {
  const now = new Date();
  const pad = (v: number) => String(v).padStart(2, '0');
  const fecha = `${pad(now.getDate())}${pad(now.getMonth() + 1)}${now.getFullYear()}${pad(now.getHours())}${pad(now.getMinutes())}`;
  const sanitize = (s: string) => s.replace(/[^a-zA-Z0-9]+/g, '');
  return `${fecha}_${sanitize(clienteClave)}_${sanitize(campana)}_${sanitize(String(consecutivo))}-${n}.png`;
}

export async function composeFinalImage(
  baseImage: HTMLImageElement,
  strokes: Stroke[],
  cropRect: CropRect | null
): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = baseImage.naturalWidth;
  canvas.height = baseImage.naturalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('No se pudo obtener el contexto 2D del canvas');

  ctx.drawImage(baseImage, 0, 0);
  strokes.forEach(stroke => drawStroke(ctx, stroke));

  let finalCanvas: HTMLCanvasElement = canvas;
  if (cropRect) {
    const cropped = document.createElement('canvas');
    cropped.width = cropRect.w;
    cropped.height = cropRect.h;
    const croppedCtx = cropped.getContext('2d');
    if (!croppedCtx) throw new Error('No se pudo obtener el contexto 2D del canvas de recorte');
    croppedCtx.drawImage(
      canvas,
      cropRect.x, cropRect.y, cropRect.w, cropRect.h,
      0, 0, cropRect.w, cropRect.h
    );
    finalCanvas = cropped;
  }

  return new Promise((resolve, reject) => {
    finalCanvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error('No se pudo componer la imagen final'));
    }, 'image/png');
  });
}
