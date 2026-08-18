export {};
declare global {
  interface Window {
    electronAPI?: {
      capturePage(rect: { x: number; y: number; width: number; height: number }): Promise<string>;
    };
  }
}
