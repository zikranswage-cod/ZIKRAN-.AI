# Zikran AI — Premium Production AI Platform

Zikran AI is an enterprise-grade, full-stack intelligence platform engineered for modern productivity. It unifies a suite of 14 advanced visual, vocal, textual, and programmatic workspace tools under a glassmorphic interface, completely optimized for both English and Urdu (اردو) locales.

---

## 💎 Features

Zikran AI organizes your work into focused, intelligent workspaces:

### 🗣️ Vocal & Transcription Workspaces
* **Voice Workspace**: Real-time fluid vocal chats. Speak naturally and receive instant verbal replies.
* **Speech to Text**: High-accuracy transcribing tool that converts speech audio streams into polished text.
* **Text to Speech**: Converts written content into cinematic voices utilizing either client-side speech synthesizers or high-fidelity cloud-synthesized voices.

### 🖼️ Vision & OCR Workspaces
* **AI Image Expert**: Detail-oriented visual analysis of layout structures, contextual scenes, objects, and text in uploaded images.
* **OCR Text Extractor**: Instantly isolates and extracts text from images with raw precision, outputting raw plain-text with no introductory filler.
* **PDF Smart Reader**: Provides document understanding of heavy PDF files. Upload a document and instantly summarize, query, or audit sections.

### ✍️ Creative Writing Engines
* **AI Writer**: Generates essays, formal letters, copywrite, stories, or blog outlines tailored by tone (Professional, Creative, Academic) and format.
* **YouTube Title Pro**: Viral title generators optimized for CTR and SEO metrics.
* **Hashtag Builder**: Multi-category trending social media hashtags sorted by organic volumes.
* **News Journalist**: Formats fact drafts into AP-style news columns or corporate press releases.
* **Translator Studio**: Preserves technical and literary nuances across bilingual languages (English <-> Urdu).

### 💻 Developer Code Studio
* **Code Studio**: Principal software architect that writes clean, documented, and secure source-code across multiple mainstream languages.
* **Code Debugger**: In-depth logical analysis, performance audits, and absolute diagnostics of buggy code snippets.

---

## 🔒 Security & API Integration

Zikran AI is built with safety as a core architectural constraint:
* **Zero Client-Side Keys**: The application implements a secure proxy server. The client never loads or holds sensitive API keys. All model queries are validated and routed through the Express gateway.
* **Dynamic Fallbacks**: The server securely consumes `AI_API_KEY` from its environment, falling back to `GEMINI_API_KEY` at runtime on development sandboxes.
* **Strict Privacy Boundaries**: All user-authored logs, conversational histories, custom contexts, and theme preferences are securely persisted in local client sandbox environments (`localStorage`) ensuring immediate and absolute user data sovereignty.

---

## 🛠️ Installation & Setup

Ensure you have **Node.js (v18+)** and **npm** installed.

### 1. Clone the Workspace
```bash
git clone <repository-url>
cd zikran-ai
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory:
```env
# Securely configure your premium engine API key
AI_API_KEY="YOUR_SECURE_API_KEY_HERE"
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Launch the Workspace in Development
```bash
npm run dev
```
The server will start on port `3000` (http://localhost:3000).

---

## 🚀 Build & Production Deployment

To package and compile Zikran AI for production (e.g., Docker, AWS, Google Cloud Run):

### 1. Compile Client & Server Bundle
```bash
npm run build
```
This performs a two-stage compilation:
1. Compiles the React client application into static single-page assets inside `dist/`.
2. Bundles the Express backend `server.ts` utilizing `esbuild` into a single, optimized self-contained CommonJS file located at `dist/server.cjs`.

### 2. Start the Production Server
```bash
npm run start
```
This launches the integrated full-stack server on host `0.0.0.0` and port `3000` from the compiled distribution bundle.

---

## 🩺 Diagnostics & Error Handling

| Symptom | Root Cause | Solution |
| :--- | :--- | :--- |
| `API_KEY is not defined` | Missing engine configuration in environment. | Set `AI_API_KEY` in the hosting secrets panel or in the root `.env` file. |
| `Payload Too Large (413)` | Dropped or uploaded media files exceeding default limits. | Zikran AI is pre-configured to handle up to 50MB. Split excessively heavy files. |
| Voice Chat Silent | Microphone permission or synthesis volume muted. | Allow microphone permissions in browser frame when prompted. Toggle "High-Fidelity AI Vocal Engine" in settings to switch synthesis engines. |
| No Web Speech input | Browser does not support Web Speech APIs. | Web Speech STT is fully supported natively on modern Chrome, Safari, and Edge. |

---

*Zikran AI — Crafting Next-Generation Digital Experiences.*
