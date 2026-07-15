import path from "node:path";
import { app, BrowserWindow, ipcMain, nativeTheme, shell } from "electron";
import {
  installExtension,
  REACT_DEVELOPER_TOOLS,
} from "electron-devtools-installer";
// import { UpdateSourceType, updateElectronApp } from "update-electron-app";
import { inDevelopment } from "./constants";
import { getBasePath } from "./utils/path";

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  const basePath = getBasePath();
  const preload = path.join(basePath, "preload.js");
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      devTools: inDevelopment,
      contextIsolation: true,
      nodeIntegration: true,
      nodeIntegrationInSubFrames: false,
      preload,
    },
    titleBarStyle: process.platform === "darwin" ? "hiddenInset" : "hidden",
    trafficLightPosition:
      process.platform === "darwin" ? { x: 5, y: 5 } : undefined,
  });

  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(basePath, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`)
    );
  }
}

async function installExtensions() {
  try {
    const result = await installExtension(REACT_DEVELOPER_TOOLS);
    console.log(`Extensions installed successfully: ${result.name}`);
  } catch {
    console.error("Failed to install extensions");
  }
}

/*
function checkForUpdates() {
  updateElectronApp({
    updateSource: {
      type: UpdateSourceType.ElectronPublicUpdateService,
      repo: "your-username/your-repo",
    },
  });
}
*/

function setupIPC() {
  ipcMain.handle("theme:getCurrentThemeMode", () => {
    return nativeTheme.themeSource;
  });

  ipcMain.handle("theme:setThemeMode", (event, mode) => {
    if (mode === "light" || mode === "dark" || mode === "system") {
      nativeTheme.themeSource = mode;
    }
    return nativeTheme.themeSource;
  });

  ipcMain.handle("theme:toggleThemeMode", () => {
    if (nativeTheme.shouldUseDarkColors) {
      nativeTheme.themeSource = "light";
    } else {
      nativeTheme.themeSource = "dark";
    }
    return nativeTheme.shouldUseDarkColors;
  });

  ipcMain.handle("window:minimizeWindow", () => {
    if (mainWindow) {
      mainWindow.minimize();
    }
  });

  ipcMain.handle("window:maximizeWindow", () => {
    if (mainWindow) {
      if (mainWindow.isMaximized()) {
        mainWindow.unmaximize();
      } else {
        mainWindow.maximize();
      }
    }
  });

  ipcMain.handle("window:closeWindow", () => {
    if (mainWindow) {
      mainWindow.close();
    }
  });

  ipcMain.handle("shell:openExternalLink", (event, args: { url: string }) => {
    if (args && args.url) {
      shell.openExternal(args.url);
    }
  });

  ipcMain.handle("app:currentPlatfom", () => {
    return process.platform;
  });

  ipcMain.handle("app:appVersion", () => {
    return app.getVersion();
  });
}

app.whenReady().then(async () => {
  try {
    createWindow();
    await installExtensions();
    // checkForUpdates();
    setupIPC();
  } catch (error) {
    console.error("Error during app initialization:", error);
  }
});

//osX only
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
//osX only ends
