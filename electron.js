const { app, BrowserWindow } = require("electron/main");

const createWindow = () => {
  const win = new BrowserWindow({
    width: 1600,
    height: 1200,
  });

  let loadUrl = "https://www.nassasi.com";
  if (process.env.DiTingServerUrl) {
    loadUrl = process.env.DiTingServerUrl;
  }

  win.loadURL(loadUrl);
  win.setMenu(null);
};

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
