// Bridge between the presenter page and the desktop app.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('podium', {
  isApp: true,
  platform: process.platform,   // 'darwin' | 'win32' | 'linux'
  // Native "Open PDF" dialog. Resolves to { name, path, data } or null.
  openDialog: () => ipcRenderer.invoke('open-dialog'),
  // PDF opened from Finder, the Dock icon, "Open With" or File > Open Recent.
  onOpenFile: (cb) => ipcRenderer.on('open-file', (_e, f) => cb(f)),
  // Menu: View > Start / End Show.
  onTogglePresent: (cb) => ipcRenderer.on('toggle-present', () => cb()),
  // Remember a dropped file in File > Open Recent.
  addRecent: (p) => ipcRenderer.send('add-recent', p)
});
