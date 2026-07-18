import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { aiClient, MODEL_ENGINE, MODEL_TTS_ENGINE } from "./server/ai-config.js";

// Make sure server runs on ES Modules correctly with `.js` extensions
async function startServer() {
  const app = express();
  const PORT = 3000;

  // Set body size limits to 50MB to support base64 file uploads (Images, PDFs)
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // API Endpoints go here
  
  // 1. Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", brand: "Zikran AI" });
  });

  // 2. Chat Streaming Endpoint (Handles text, history, custom instructions, and base64 files)
  app.post("/api/chat/stream", async (req, res) => {
    const { contents, systemInstruction, temperature, model } = req.body;

    if (!contents || !Array.isArray(contents)) {
      return res.status(400).json({ error: "Missing or invalid 'contents' in request body" });
    }

    try {
      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");

      // Map customized Zikran engines to authentic Gemini models
      let apiModel = MODEL_ENGINE; // Default gemini-3.5-flash
      if (model === "Zikran-Pro") {
        apiModel = "gemini-2.5-flash";
      } else if (model === "Zikran-Ultra") {
        apiModel = "gemini-2.5-pro";
      }

      // Set up temperature and custom instructions config
      const config: any = {};
      if (systemInstruction) {
        config.systemInstruction = systemInstruction;
      }
      if (typeof temperature === "number") {
        config.temperature = temperature;
      }

      const streamResponse = await aiClient.models.generateContentStream({
        model: apiModel,
        contents: contents,
        config: config,
      });

      for await (const chunk of streamResponse) {
        if (chunk.text) {
          res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
        }
      }

      res.write("data: [DONE]\n\n");
      res.end();
    } catch (error: any) {
      console.error("Zikran AI API Error:", error);
      res.write(`data: ${JSON.stringify({ error: error.message || "An error occurred during generation" })}\n\n`);
      res.end();
    }
  });

  // 3. Premium TTS Endpoint using the high-fidelity speech synthesis engine
  app.post("/api/tts", async (req, res) => {
    const { text, voiceName } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Missing 'text' for TTS" });
    }

    const selectedVoice = voiceName || "Zephyr"; // Fallback to Zephyr

    try {
      const response = await aiClient.models.generateContent({
        model: MODEL_TTS_ENGINE,
        contents: [{ parts: [{ text: `Say: ${text}` }] }],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: selectedVoice },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        throw new Error("No audio data returned from speech engine");
      }

      res.json({ audio: base64Audio });
    } catch (error: any) {
      console.error("TTS Generation Error:", error);
      res.status(500).json({ error: error.message || "Speech synthesis failed" });
    }
  });

  // Setup Vite development middleware OR serve built static files
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Zikran AI Server is running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start Zikran AI server:", err);
});
