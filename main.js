// Podium – Mac app shell (Electron main process)
const { app, BrowserWindow, screen, ipcMain, dialog, Menu, powerSaveBlocker } = require('electron');
const path = require('path');
const fs = require('fs');

let win = null;
let pendingFile = null;   // file opened before the window was ready
let blocker = null;       // keeps the displays awake during a show

/* ---------- files ---------- */
function readPdf(p) {
  return { name: path.basename(p), path: p, data: fs.readFileSync(p) };
}
function openPath(p) {
  if (!p || !/\.pdf$/i.test(p)) return;
  if (!win || win.webContents.isLoading()) { pendingFile = p; return; }
  try {
    win.webContents.send('open-file', readPdf(p));
    app.addRecentDocument(p);
    if (win.isMinimized()) win.restore();
    win.focus();
  } catch (e) {
    dialog.showErrorBox('Podium', 'Could not open ' + path.basename(p) + '\n\n' + e.message);
  }
}
async function showOpenDialog() {
  const r = await dialog.showOpenDialog(win, {
    title: 'Open presentation',
    filters: [{ name: 'PDF', extensions: ['pdf'] }],
    properties: ['openFile']
  });
  return r.canceled || !r.filePaths[0] ? null : r.filePaths[0];
}

// Finder: double-click / "Open With" / drop on the Dock icon. Must be set before ready.
app.on('open-file', (e, p) => { e.preventDefault(); openPath(p); });

ipcMain.handle('open-dialog', async () => {
  const p = await showOpenDialog();
  if (!p) return null;
  app.addRecentDocument(p);
  return readPdf(p);
});
ipcMain.on('add-recent', (_e, p) => { if (p) app.addRecentDocument(p); });

/* ---------- audience window ---------- */
function targetDisplay() {
  const here = screen.getDisplayMatching(win.getBounds());
  const other = screen.getAllDisplays().find(d => d.id !== here.id);
  return { display: other || here, external: !!other };
}

function createWindow() {
  win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 960, minHeight: 600,
    title: 'Podium',
    backgroundColor: '#0e1014',
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 20, y: 28 },
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      sandbox: false
    }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.once('ready-to-show', () => win.show());
  win.on('closed', () => { win = null; app.quit(); });

  win.webContents.on('did-finish-load', () => {
    if (pendingFile) { const p = pendingFile; pendingFile = null; openPath(p); }
  });

  // The page opens the audience window with window.open('', 'podium-audience').
  // Put it on the projector, full screen; on a single screen keep it a normal window.
  let target = null;
  win.webContents.setWindowOpenHandler(({ frameName }) => {
    if (frameName !== 'podium-audience') return { action: 'deny' };
    target = targetDisplay();
    const b = target.display.bounds;
    const w = target.external ? b.width : 1280, h = target.external ? b.height : 720;
    return {
      action: 'allow',
      overrideBrowserWindowOptions: {
        x: target.external ? b.x : Math.round(b.x + (b.width - w) / 2),
        y: target.external ? b.y : Math.round(b.y + (b.height - h) / 2),
        width: w, height: h,
        title: 'Podium – Audience',
        backgroundColor: '#000000',
        autoHideMenuBar: true,
        show: false
      }
    };
  });
  win.webContents.on('did-create-window', (child) => {
    const t = target || targetDisplay();
    child.once('ready-to-show', () => {
      child.showInactive();
      if (t.external) {
        child.setBounds(t.display.bounds);
        child.setFullScreen(true);
      }
      setTimeout(() => win && win.focus(), 300);   // keep the keyboard on the presenter
    });
    if (blocker === null) blocker = powerSaveBlocker.start('prevent-display-sleep');
    child.on('closed', () => {
      if (blocker !== null && powerSaveBlocker.isStarted(blocker)) powerSaveBlocker.stop(blocker);
      blocker = null;
    });
  });
}

/* ---------- menu ---------- */
function buildMenu() {
  const tpl = [
    { role: 'appMenu' },
    {
      label: 'File',
      submenu: [
        { label: 'Open…', accelerator: 'CmdOrCtrl+O', click: async () => { const p = await showOpenDialog(); if (p) openPath(p); } },
        { role: 'recentDocuments', submenu: [{ role: 'clearRecentDocuments' }] },
        { type: 'separator' },
        { role: 'close' }
      ]
    },
    { role: 'editMenu' },
    {
      label: 'View',
      submenu: [
        { label: 'Start / End Show', accelerator: 'CmdOrCtrl+Return', click: () => win && win.webContents.send('toggle-present') },
        { type: 'separator' },
        { role: 'togglefullscreen' },
        { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }
      ]
    },
    { role: 'windowMenu' }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(tpl));
}

app.whenReady().then(() => {
  buildMenu();
  createWindow();
  app.on('activate', () => { if (!win) createWindow(); });
});
app.on('window-all-closed', () => app.quit());
