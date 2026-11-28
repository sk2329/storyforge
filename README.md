# StoryForge AI — Interactive Literary Story & Pixel Spirit Studio

**Live Demo:** https://storyforge-ai-studio-k7kh.netlify.app

StoryForge AI is a zero-backend, browser-based interactive short story studio that combines structured narrative engineering, procedural **16×16 Pixel Spirit** character sprites, and an inline editing & prose refining workspace.

## Features

- **Editorial Auth Gateway**: Split-panel **Log In** and **Sign Up** pages with password strength meter, demo account (`demo@storyforge.studio` / `storyforge123`), and **Guest Author** entry.
- **Pixel Spirit Forge**: Generates an animated 16×16 Pixel Spirit from each character's name, role, traits, and genre, with archetype overrides, headgear/relic/color customization, live pixel painting, and `256×256` PNG export.
- **Dual-Mode Story Engine**: Instant offline story synthesis (**StoryForge Narrative-v1**) plus optional live **Google Gemini** or **OpenAI-compatible** API integration.
- **Direct Editor & Refining Studio**: Edit titles, paragraphs, and scene breaks inline; apply one-click refinements (*Polish Imagery*, *Sharpen Dialogue*, *Deepen Tension*, *Tighten Prose*, *Expand Ending*), custom instructions, epilogues, plot twists, and **Undo / Redo** revision control.
- **Typography & Exports**: Switch between **Newsreader**, **Cormorant Garamond**, **Lora**, and **Plus Jakarta Sans**, toggle **Warm Parchment / Midnight Ink**, save to a per-user **Library**, and export to `.MD`, `.TXT`, or Print/PDF.

## Project Structure

```text
storyforge-ai/
├── index.html             # App markup, Auth Gateway, Studio & Modals
├── styles.css             # Warm Parchment / Midnight Ink editorial styles
├── app.js                 # Auth, Pixel Spirit engine, story generator & editor
├── netlify.toml           # Netlify static publish config
├── SRS.md                 # Hackathon SRS (Project Steps)
├── StoryForge_AI_SRS.docx # Microsoft Word SRS document
├── .gitignore
└── README.md
```

## Run Locally

Open `index.html` directly in a browser, or run any static server from this folder:

```bash
python -m http.server 8765 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8765/index.html`.
