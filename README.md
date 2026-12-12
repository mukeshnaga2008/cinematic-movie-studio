# Cinematic Movie Studio — BIONODE ’26 Promo Sequencer

A browser-based widescreen cinematic presentation, motion-timeline studio, and video exporter built in React and Vite for creating the **BIONODE ’26** launch trailer.

---

## Problem Statement

Creating polished event launch trailers and animated slide reels typically requires heavy desktop video editors, external render pipelines, and manual audio-sync adjustments—making rapid iteration during hackathon prep slow and inflexible.

## Solution

**Cinematic Movie Studio** provides a lightweight, real-time web studio that sequences high-resolution visual scenes with smooth Ken Burns camera motions (`zoom_in`, `zoom_out`, `dolly_parallax`, `pan_left`, `pan_right`), synthesized Web Audio soundscapes, AI-assisted prompt/scene controls, and direct in-browser video export.

---

## Key Features

- **Widescreen Theater Viewport (`WidescreenTheater.jsx` & `CinematicCanvas.jsx`):** Renders a 7-scene promotional sequence (*Decode Life*, *6 Hours of Innovation*, *Where Ideas Become Impact*, *Design Tomorrow*, *Bannari Amman Institute of Technology*, *BIONODE ’26 Launch*, and *Event Details*).
- **Interactive Timeline Controls (`TimelineControls.jsx`):** Play, pause, scrub, reorder/inspect scenes, and adjust motion styles and durations.
- **AI Prompt Assistant (`AIPromptAssistant.jsx`):** Interactive helper for customizing scene narratives and cinematic cues.
- **Procedural Cinematic Audio (`cinematicAudio.js`):** Real-time Web Audio API sound design synchronized to playback.
- **In-Browser Video Export (`videoExporter.js`):** Records and exports the rendered canvas animation directly from the browser.

---

## Technology Stack

- **Frontend:** React 19, JavaScript (ES Modules)
- **Build Tool:** Vite 8
- **Icons:** Lucide React
- **Audio & Video:** HTML5 Canvas + Web Audio API + MediaRecorder
- **Linting:** Oxlint

---

## Project Structure

```text
cinematic_movie_studio/
├── public/
│   └── images/                  # 7 storyboard scene backdrops
├── src/
│   ├── components/
│   │   ├── AIPromptAssistant.jsx
│   │   ├── CinematicCanvas.jsx
│   │   ├── TimelineControls.jsx
│   │   └── WidescreenTheater.jsx
│   ├── styles/main.css
│   ├── utils/
│   │   ├── cinematicAudio.js
│   │   └── videoExporter.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
```

---

## Installation & Execution

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mukeshnaga2008/cinematic-movie-studio.git
   cd cinematic-movie-studio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open the local Vite URL printed in your terminal (typically [http://localhost:5173](http://localhost:5173)).

4. **Build and preview production bundle:**
   ```bash
   npm run build
   npm run preview
   ```

---

## Limitations

- **Browser Codec Support:** Direct video export (`videoExporter.js`) relies on browser `MediaRecorder` API codecs (WebM/VP8/VP9), which vary slightly across browsers.
- **Client-Side Rendering:** High-resolution multi-minute exports are bounded by client CPU/GPU canvas frame rate.

## Development Roadmap

- [x] 7-scene widescreen sequencer, Ken Burns camera motions, Web Audio procedural soundscape, and canvas video exporter.
- [ ] Add custom storyboard JSON import/export and scene duration timeline scrubbing presets.

## License

Licensed under the [MIT License](./LICENSE).

