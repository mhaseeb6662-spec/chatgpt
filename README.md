# 🤖 Abdul Haseeb AI — Desktop Application

Electron.js + React + Gemini API se bani desktop app.

---

## ⚡ Installation (Step by Step)

### Step 1 — Prerequisites Install karein
Pehle yeh install hone chahiye:
- [Node.js](https://nodejs.org/) (v18 ya usse upar)
- [Git](https://git-scm.com/) (optional)

### Step 2 — Project folder mein jaein
```bash
cd haseeb-ai-electron
```

### Step 3 — Dependencies install karein
```bash
npm install
```

### Step 4 — Apna Gemini API Key daalen
`src/constants.js` file kholein aur apna API key daalen:

```js
const GEMINI_API_KEY = 'AIzaSy...'   // <-- yahan apna key daalen
```

**Free API Key kahan se milega?**
👉 https://aistudio.google.com/app/apikey

### Step 5 — App chalayein (Development)
```bash
npm run electron:dev
```

---

## 📦 Desktop App Build karna (.exe / .dmg / .AppImage)

### Windows ke liye (.exe installer):
```bash
npm run electron:build:win
```

### Mac ke liye (.dmg):
```bash
npm run electron:build:mac
```

### Linux ke liye (.AppImage):
```bash
npm run electron:build:linux
```

### Sab platforms ke liye:
```bash
npm run electron:build
```

Build hone ke baad `release/` folder mein aapka installer milega! 🎉

---

## 📁 Project Structure

```
haseeb-ai-electron/
├── main.js          ← Electron main process
├── preload.js       ← Electron security bridge
├── index.html       ← HTML entry point
├── vite.config.js   ← Vite bundler config
├── package.json     ← Scripts & build config
└── src/
    ├── App.jsx      ← React app (aapka UI)
    ├── main.jsx     ← React entry
    ├── constants.js ← API key yahan daalen
    └── assets/
        └── haseeb.png  ← Apni photo yahan rakhein
```

---

## 🖼️ Apni Photo Add karna

1. Apni photo `src/assets/haseeb.png` mein replace karein
2. `src/App.jsx` mein yeh line uncomment karein:
   ```js
   import userimg from "./assets/haseeb.png";
   const userimg = null  // <-- is line ko comment karein
   ```

---

## 🛠️ Available Scripts

| Command | Kya karta hai |
|---------|--------------|
| `npm run dev` | Sirf React web server chalata hai |
| `npm run electron` | Sirf Electron chalata hai (already built hona chahiye) |
| `npm run electron:dev` | React + Electron dono development mode mein |
| `npm run electron:build` | Final app build karta hai |
| `npm run electron:build:win` | Windows .exe banata hai |

---

## 👤 Developer
**Abdul Haseeb** — Full Stack Developer  
⚡ Available for hire
