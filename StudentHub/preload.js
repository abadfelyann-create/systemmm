
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("studentHub", {
  askAI: (messages) => ipcRenderer.invoke("ai:ask", messages)
});
