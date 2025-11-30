import { contextBridge, ipcRenderer } from "electron";

const api = {
  ping: () => ipcRenderer.invoke("ping"),
  print: (options) => ipcRenderer.invoke("print-current-window", options),
  openExternal: (url) => ipcRenderer.send("open-external", url),
};

contextBridge.exposeInMainWorld("electronAPI", api);
