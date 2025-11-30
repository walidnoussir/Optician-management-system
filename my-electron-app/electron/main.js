import { app, BrowserWindow, ipcMain, shell } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { initialize, enable } from "@electron/remote/main/index.js";

import { startServer } from "../backend/server.js";

process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = "true";

initialize();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isDev = process.env.NODE_ENV === "development" || !app.isPackaged;

let mainWindow;

async function createWindow() {
  await startServer();

  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 1024,
    minHeight: 720,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: "#101828",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      spellcheck: false,
    },
  });

  enable(win.webContents);

  const devServerURL =
    process.env.VITE_DEV_SERVER_URL || "http://localhost:5173";
  const buildPath = path.join(__dirname, "../dist/index.html");

  if (isDev) {
    await win.loadURL(devServerURL);
    win.webContents.openDevTools({ mode: "detach" });
  } else {
    await win.loadFile(buildPath);
  }

  win.once("ready-to-show", () => {
    win.show();
  });

  win.on("closed", () => {
    mainWindow = undefined;
  });

  return win;
}

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) {
        mainWindow.restore();
      }
      mainWindow.focus();
    }
  });

  app.whenReady().then(async () => {
    if (process.platform === "win32") {
      app.setAppUserModelId("com.opticshop.desktop");
    }

    mainWindow = await createWindow();

    app.on("activate", async () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        mainWindow = await createWindow();
      }
    });
  });
}

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

ipcMain.handle("ping", () => "pong");

ipcMain.handle("print-current-window", (event, options = {}) => {
  return new Promise((resolve, reject) => {
    event.sender.print(
      {
        silent: false,
        printBackground: true,
        ...options,
      },
      (success, failureReason) => {
        if (!success) {
          reject(new Error(failureReason || "Print job cancelled"));
        } else {
          resolve(true);
        }
      }
    );
  });
});

ipcMain.on("open-external", (_event, targetUrl) => {
  if (targetUrl) {
    shell.openExternal(targetUrl);
  }
});
