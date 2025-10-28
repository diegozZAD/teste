const { app, BrowserWindow, ipcMain, session, dialog } = require('electron');
const path = require('path');

const registeredPartitions = new Set();

function registerDownloadHandler(partition) {
  if (registeredPartitions.has(partition)) {
    return;
  }

  registeredPartitions.add(partition);

  const targetSession = session.fromPartition(partition);

  targetSession.on('will-download', async (event, item) => {
    event.preventDefault();

    const defaultPath = path.join(app.getPath('downloads'), item.getFilename());

    const { canceled, filePath } = await dialog.showSaveDialog({
      title: 'Salvar download',
      defaultPath
    });

    if (canceled || !filePath) {
      item.cancel();
      return;
    }

    item.setSavePath(filePath);
    item.resume();
  });
}

ipcMain.handle('register-download-partition', async (_event, partition) => {
  if (typeof partition !== 'string' || partition.length === 0) {
    return;
  }

  registerDownloadHandler(partition);
});

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true
    }
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.loadFile('index.html');
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
