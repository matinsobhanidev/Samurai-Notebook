const { app, BrowserWindow, ipcMain, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');

const file = () => path.join(app.getPath('userData'), 'samurai-notes.json');

ipcMain.handle('load', () => {
  try { return JSON.parse(fs.readFileSync(file(), 'utf8')); } catch (e) { return null; }
});
/* async, serialized, atomic writes: never blocks the UI process */
let writing = Promise.resolve();
ipcMain.handle('save', (_e, data) => {
  writing = writing.then(async () => {
    const tmp = file() + '.tmp';
    await fs.promises.writeFile(tmp, JSON.stringify(data), 'utf8');
    await fs.promises.rename(tmp, file());
  }).catch(() => {});
  return writing.then(() => true);
});

const external = url => { if (/^https:\/\//.test(url)) shell.openExternal(url); };

function createWindow() {
  const win = new BrowserWindow({
    width: 1360, height: 840, minWidth: 980, minHeight: 600,
    backgroundColor: '#241510',
    autoHideMenuBar: true,
    title: 'Samurai Notebook',
    icon: path.join(__dirname, 'assets', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.webContents.setWindowOpenHandler(({ url }) => { external(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => {
    if (url !== win.webContents.getURL()) { e.preventDefault(); external(url); }
  });
  win.loadFile('index.html');
}

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_w, _p, cb) => cb(false));
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
