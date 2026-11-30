
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

const OLLAMA_URL = "http://127.0.0.1:11434/api/chat";
const AI_MODEL = "llama3.2:3b";

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 900,
    minHeight: 650,
    backgroundColor: "#0b1020",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile("index.html");
}

ipcMain.handle("ai:ask", async (_event, messages) => {
  try {
    if (!Array.isArray(messages) || messages.length === 0) {
      return { ok: false, message: "Please enter a question first." };
    }

    const safeMessages = messages
      .filter(item =>
        item &&
        ["user", "assistant"].includes(item.role) &&
        typeof item.content === "string"
      )
      .slice(-20)
      .map(item => ({
        role: item.role,
        content: item.content.slice(0, 5000)
      }));

    if (!safeMessages.length) {
      return { ok: false, message: "No valid chat messages were received." };
    }

    const response = await fetch(OLLAMA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: AI_MODEL,
        stream: false,
        messages: [
          {
            role: "system",
            content:
              "You are StudentHub AI, a helpful and friendly assistant. " +
              "Answer a wide range of questions, not only school questions. " +
              "Explain clearly, give examples when useful, and use simple language. " +
              "If you are unsure, say so instead of inventing facts."
          },
          ...safeMessages
        ]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        ok: false,
        message: data.error || "Ollama returned an error."
      };
    }

    const answer = data.message?.content?.trim();

    if (!answer) {
      return { ok: false, message: "The AI returned an empty response." };
    }

    return { ok: true, answer };

  } catch (error) {
    console.error("Ollama connection error:", error);

    return {
      ok: false,
      message:
        "Hindi makakonekta sa Ollama. Siguraduhing bukas ang Ollama at naka-install ang llama3.2:3b model."
    };
  }
});

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
