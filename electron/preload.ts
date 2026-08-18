import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  capturePage: (rect: { x: number; y: number; width: number; height: number }) =>
    ipcRenderer.invoke('capture-page', rect),
});
