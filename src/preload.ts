import { contextBridge, ipcRenderer } from "electron";

const electronAPI = {
  app: {
    getVersion: (): Promise<string> => ipcRenderer.invoke("app:getVersion"),
  },
} satisfies ElectronAPI;

contextBridge.exposeInMainWorld("electronAPI", electronAPI);
