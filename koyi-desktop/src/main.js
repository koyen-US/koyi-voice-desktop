const { app, BrowserWindow, BrowserView, session, shell, Menu, ipcMain } = require('electron');
const path = require('path');

const SITES = [
  { id: 'to',      icon: '↗',  label: '全部站点', url: 'https://to.koyi.uk/' },
  { id: 'weather', icon: '☀',  label: '天气',     url: 'https://weather.koyi.uk/' },
  { id: 'port',    icon: '⚓',  label: '口岸',     url: 'https://port.koyi.uk/' },
  { id: 'walk',    icon: '➤',  label: '步行',     url: 'https://walk.koyi.uk/' },
  { id: 'ps',      icon: '🖨', label: '驱动',     url: 'https://ps.koyi.uk/' },
  { id: 'otp',     icon: '⚿',  label: '验证码',   url: 'https://otp.koyi.uk/' },
  { id: 'edge',    icon: '💬', label: '聊天',     url: 'https://edge.koyi.uk/' }
];
const SIDEBAR_W = 76;

if (!app.requestSingleInstanceLock()) app.quit();

let win = null;
const views = {};   // id -> BrowserView（每站独立会话页，切换不重载）
let current = 'to';

function isKoyi(url) {
  try { const h = new URL(url).hostname; return h === 'koyi.uk' || h.endsWith('.koyi.uk'); }
  catch (e) { return false; }
}

function layout() {
  if (!win) return;
  const b = win.getContentBounds();
  const v = views[current];
  if (v) v.setBounds({ x: SIDEBAR_W, y: 0, width: Math.max(0, b.width - SIDEBAR_W), height: b.height });
}

function getView(site) {
  if (views[site.id]) return views[site.id];
  const view = new BrowserView({
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });
  view.webContents.setWindowOpenHandler(({ url }) => {
    if (isKoyi(url)) { view.webContents.loadURL(url); }
    else shell.openExternal(url);
    return { action: 'deny' };
  });
  view.webContents.on('will-navigate', (e, url) => {
    if (!isKoyi(url) && !url.startsWith('about:')) { e.preventDefault(); shell.openExternal(url); }
  });
  view.webContents.loadURL(site.url);
  views[site.id] = view;
  return view;
}

function show(id) {
  const site = SITES.find(s => s.id === id) || SITES[0];
  current = site.id;
  win.setBrowserView(getView(site));
  layout();
  win.setTitle('Koyi · ' + site.label);
}

function createWindow() {
  win = new BrowserWindow({
    width: 1180, height: 800, minWidth: 640, minHeight: 480,
    autoHideMenuBar: true, backgroundColor: '#0d1117', title: 'Koyi',
    webPreferences: {
      contextIsolation: true, nodeIntegration: false,
      preload: path.join(__dirname, 'preload.js')
    }
  });
  // 麦克风/摄像头/定位：只允许 koyi.uk（聊天通话、天气定位要用）
  session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => {
    cb(isKoyi(wc.getURL()) &&
       ['media', 'audioCapture', 'videoCapture', 'geolocation', 'notifications'].indexOf(permission) >= 0);
  });
  win.loadFile(path.join(__dirname, 'sidebar.html'));
  win.webContents.on('did-finish-load', () => show(current));
  win.on('resize', layout);
  win.on('closed', () => { win = null; });
}

ipcMain.on('show-site', (e, id) => show(id));
ipcMain.on('nav', (e, action) => {
  const wc = views[current] && views[current].webContents;
  if (!wc) return;
  if (action === 'back' && wc.canGoBack()) wc.goBack();
  if (action === 'forward' && wc.canGoForward()) wc.goForward();
  if (action === 'reload') wc.reload();
  if (action === 'external') shell.openExternal(wc.getURL());
});

app.whenReady().then(() => { Menu.setApplicationMenu(null); createWindow(); });
app.on('window-all-closed', () => app.quit());
app.on('activate', () => { if (!win) createWindow(); });
