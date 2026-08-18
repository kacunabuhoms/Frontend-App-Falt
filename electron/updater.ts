import { autoUpdater } from 'electron-updater';
import type { BrowserWindow } from 'electron';

export function iniciarAutoUpdate(_win: BrowserWindow) {
  if (process.env.VITE_DEV_SERVER_URL) return; // en dev no se actualiza

  autoUpdater.autoDownload = true;

  autoUpdater.on('update-downloaded', () => {
    autoUpdater.quitAndInstall(true, true); // silencioso, y reabre la app
  });

  autoUpdater.on('error', (err) => {
    console.error('[updater]', err); // nunca bloquear el arranque
  });

  autoUpdater.checkForUpdates();
}
