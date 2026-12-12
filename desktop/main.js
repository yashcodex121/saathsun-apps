const { app, BrowserWindow, session } = require("electron");
const path = require("path");

const APP_URL = "https://sathsun.vercel.app/";

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 960,
    minHeight: 640,
    title: "SaathSun — Listen Together",
    backgroundColor: "#05070d",
    autoHideMenuBar: true,
    icon: path.join(__dirname, "icon.png"),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
    },
  });

  // Allow Google Sign-In OAuth popups inside Electron
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (
      url.startsWith("https://accounts.google.com") ||
      url.startsWith("https://sathsun.vercel.app")
    ) {
      return {
        action: "allow",
        overrideBrowserWindowOptions: {
          width: 500,
          height: 640,
          backgroundColor: "#05070d",
          autoHideMenuBar: true,
        },
      };
    }
    return { action: "allow" };
  });

  win.loadURL(APP_URL);
}

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_wc, _perm, cb) => cb(true));
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
