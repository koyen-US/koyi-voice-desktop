const { app, BrowserWindow, session, shell, Menu } = require('electron');
const CHAT_URL = process.env.KOYI_CHAT_URL || 'https://chat.koyi.uk/';
if (!app.requestSingleInstanceLock()) app.quit();
function createWindow() {
  const win = new BrowserWindow({
    width: 1100, height: 760, autoHideMenuBar: true,
    backgroundColor: '#0d1117', title: 'Koyi Voice 语音聊天',
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });
  // 麦克风/摄像头：只允许 chat.koyi.uk
  session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => {
    const url = wc.getURL();
    cb((permission === 'media' || permission === 'audioCapture') && url.startsWith('https://chat.koyi.uk'));
  });
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.loadURL(CHAT_URL);
}
app.whenReady().then(() => { Menu.setApplicationMenu(null); createWindow(); });
app.on('window-all-closed', () => app.quit());
