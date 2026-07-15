import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electronAPI", {
  theme: {
    getCurrentThemeMode: () => ipcRenderer.invoke("theme:getCurrentThemeMode"),
    setThemeMode: (mode: "light" | "dark" | "system") =>
      ipcRenderer.invoke("theme:setThemeMode", mode),
    toggleThemeMode: () => ipcRenderer.invoke("theme:toggleThemeMode"),
  },
  window: {
    minimizeWindow: () => ipcRenderer.invoke("window:minimizeWindow"),
    maximizeWindow: () => ipcRenderer.invoke("window:maximizeWindow"),
    closeWindow: () => ipcRenderer.invoke("window:closeWindow"),
  },
  shell: {
    openExternalLink: (args: { url: string }) =>
      ipcRenderer.invoke("shell:openExternalLink", args),
  },
  app: {
    currentPlatfom: () => ipcRenderer.invoke("app:currentPlatfom"),
    appVersion: () => ipcRenderer.invoke("app:appVersion"),
  },
});
