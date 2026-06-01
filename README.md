# Inkwell Mobile Web App

This folder now contains a complete mobile-ready PWA for the Inkwell writing companion with AI-powered features.

## Files
- `index.html` — app entry point
- `modules.json` — lesson and practice content
- `manifest.json` — install metadata
- `sw.js` — offline service worker
- `icon.svg` — app icon for install
- `api_server.py` — backend API proxy server
- `API_SETUP_GUIDE.md` — Complete API setup instructions
- `API_QUICK_REFERENCE.md` — Quick reference for using APIs

## Run locally

### Option 1: Web app only (no AI features)
1. Open a terminal in this folder.
2. Run a local server:
   ```bash
   python3 -m http.server 8000
   ```
3. Open http://localhost:8000 in your browser.

### Option 2: With API features (Claude, OpenAI, ElevenLabs)
1. **Set up API keys** — See [API_SETUP_GUIDE.md](API_SETUP_GUIDE.md)

2. **Terminal 1 - Start the API server**:
   ```bash
   export ANTHROPIC_API_KEY="your-key"
   export OPENAI_API_KEY="your-key"
   export ELEVENLABS_API_KEY="your-key"
   python api_server.py
   ```

3. **Terminal 2 - Start the web app**:
   ```bash
   python3 -m http.server 8001
   ```

4. Open http://localhost:8001 in your browser.

## Features

- **AI-Graded Exercises** - Get instant feedback on essays using Claude or OpenAI
- **Text-to-Speech** - Lessons narrated with natural voices via ElevenLabs
- **Offline Support** - App shell caching for offline access
- **Mobile-First Design** - Optimized for phones and tablets
- **PWA Install** - Add app to home screen on mobile

## API Support

The app now supports three AI services:

| Service | Feature | Setup |
|---------|---------|-------|
| **Anthropic (Claude)** | Essay grading | [API_SETUP_GUIDE.md](API_SETUP_GUIDE.md#anthropic-claude) |
| **OpenAI** | Alternative essay grading | [API_SETUP_GUIDE.md](API_SETUP_GUIDE.md#openai) |
| **ElevenLabs** | Text-to-speech narration | [API_SETUP_GUIDE.md](API_SETUP_GUIDE.md#elevenlabs) |

## Notes
- The app is designed for mobile screens and includes offline caching for the app shell and lesson data.
- `inkwell-ai (2).html` is kept as the original source file.
- PWA install support is enabled via `manifest.json` and `sw.js`.
- API keys are proxied through `api_server.py` to avoid CORS issues and keep keys secure.
