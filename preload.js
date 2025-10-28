const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  registerDownloadPartition: (partition) => ipcRenderer.invoke('register-download-partition', partition)
});
