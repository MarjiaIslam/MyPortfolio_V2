# Marjia Islam — Gamified Pixel Portfolio

Live site: <https://marjiaislam.netlify.app/>

A personal portfolio built as a small game. Visitors return three artifacts —
**QUALITY**, **CODE** and **DATA** — to their matching stations in a pixel-art workshop,
earn XP, and unlock a project archive of folders they can open and read.

Built with plain HTML, CSS and JavaScript. No build step, no dependencies to install.

## Overview

| Section | What it does |
| --- | --- |
| **01 · Quest** | Drag-and-drop pixel game. Each artifact returned unlocks a panel about that side of my work and awards 100 XP. |
| **02 · About** | Cassette-player interface. Press play and the tape walks through my story line by line. |
| **03 · Skills** | An orbiting skill ring plus a six-slot inventory of languages, frameworks, tools, hardware, ML and concepts. |
| **04 · Projects** | Eight project folders. Click one to open a case-file window with the course it came from, highlights, stack and links. |
| **05 · Journey** | Education, experience, certifications, interests and shared study notes. |
| **06 · Contact** | Email, phone, GitHub, LinkedIn, CV and location. |

## Features

- Drag-and-drop quest with XP, progress dots, reward popups and a wrong-drop shake
- Click-to-carry fallback so the quest works by tap and by keyboard focus
- Project archive gated behind the quest, with a **Skip quest & unlock archive** button
  so no visitor is ever blocked from the actual work
- Cassette about-section with spinning reels, equaliser and track timer
- Light and dark themes, remembered in `localStorage` and defaulting to the system setting
- Scroll-spy navigation, mobile menu, scroll-reveal animations, sparkle cursor
- Fully responsive, and honours `prefers-reduced-motion`

## Tech Stack

- HTML5
- CSS3 (custom properties, grid, pixel-art shapes built from plain elements)
- JavaScript (vanilla, no framework)
- Google Fonts — Doto, Space Mono, DM Mono
- Font Awesome (CDN)

## Project Structure

```
.
├── index.html    # all six sections + quest markup + project modal
├── style.css     # pixel design system, themes, responsive rules
├── script.js     # quest engine, cassette, project data, theming
└── README.md
```

All project data lives in the `PROJECTS` array near the middle of `script.js`,
and the quest content lives in the `MODULES` object at the top — those two are the
only places to edit to change what the site says about the work.

## Run Locally

No build step is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/MarjiaIslam/MyPortfolio_V2.git
   ```

2. Open `index.html` in a browser.

Optional: use VS Code Live Server for auto-reload while editing.

## Customization Guide

- **Quest content** — edit `MODULES` in `script.js` (titles, summaries, toolkits, pixel SVG glyphs)
- **Projects** — edit the `PROJECTS` array in `script.js`; each entry renders a folder and its modal
- **Skills orbit** — edit `ORBIT_SKILLS` in `script.js`
- **About tape** — edit the `<p data-line>` elements inside `#cassette-lyrics` in `index.html`
- **Colours** — every colour is a custom property in the `:root` and `[data-theme="dark"]` blocks at the top of `style.css`

## Credits

Design and interaction concept adapted from the MIT-licensed
[gamified portfolio template](https://github.com/vidella/bts-gamified-portfolio) by **@tipandtale**.
That template is React + TypeScript; this is an independent vanilla HTML/CSS/JS build with
original artwork and my own content, following its layout, palette and game mechanics.

## Contact

- Email: marjia3035@gmail.com
- Phone: +880 1711 379663
- GitHub: https://github.com/MarjiaIslam
- LinkedIn: https://www.linkedin.com/in/marjiaislam3035
- Portfolio: https://marjiaislam.netlify.app/

## License

This project is for personal portfolio use.
If you reuse the structure, please customize the content and styling to make it your own.
