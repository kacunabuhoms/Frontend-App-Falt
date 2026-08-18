import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { iniciarAutoUpdate } from './updater';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEV_URL = process.env.VITE_DEV_SERVER_URL;

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.once('ready-to-show', () => win.show());

  if (DEV_URL) {
    win.loadURL(DEV_URL);
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  // Lo que captureService.ts lleva esperando: captura del área del video.
  ipcMain.handle('capture-page', async (_e, rect: Electron.Rectangle) => {
    const image = await win.webContents.capturePage(rect);
    return image.toDataURL();
  });

  return win;
}

app.whenReady().then(() => {
  const win = createWindow();
  iniciarAutoUpdate(win);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
