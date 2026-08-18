const SAMPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
  <rect width="960" height="540" fill="#1e293b"/>
  <rect x="20" y="20" width="920" height="500" fill="none" stroke="#475569" stroke-width="4" stroke-dasharray="12 8"/>
  <text x="480" y="260" font-family="sans-serif" font-size="36" fill="#e2e8f0" text-anchor="middle">Captura de muestra (mock)</text>
  <text x="480" y="310" font-family="sans-serif" font-size="20" fill="#94a3b8" text-anchor="middle">Se reemplaza por el fotograma real del video cuando exista Electron</text>
</svg>`;

export const sampleCapturePlaceholder = `data:image/svg+xml;utf8,${encodeURIComponent(SAMPLE_SVG)}`;
