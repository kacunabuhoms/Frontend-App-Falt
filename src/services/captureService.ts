import { sampleCapturePlaceholder } from '../assets/sampleCapturePlaceholder';

export async function captureVideoFrame(): Promise<string> {
  // TODO: reemplazar por window.electronAPI.capturePage(rect) cuando exista el andamiaje de Electron
  // para v3 (ver docs/superpowers/specs/2026-07-27-captura-video-editor-design.md). Por ahora siempre
  // devuelve la imagen de muestra.
  return sampleCapturePlaceholder;
}
