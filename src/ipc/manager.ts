class IPCManager {
  get client() {
    return window.electronAPI;
  }
}

export const ipc = new IPCManager();
