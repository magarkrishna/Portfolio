# Krishna Magar — Portfolio

A hand-built personal portfolio: an editorial dark layout with a twinkling star
field, a short opening sequence, typewriter text, English/Chinese language
modes and a project detail panel.

No frameworks, no build step. Just HTML, CSS and vanilla JavaScript.

## Features

- One-page layout: Home, About, Projects, Contact
- Instrument Serif display type with self-hosted web fonts
- A 3-second opening sequence (`Krishna Magar` / 宇泽) on first visit
- Animated star field that reacts to the cursor
- Typewriter intro line
- English ↔ Chinese: hover translations (matrix-style reveal) plus an `EN / 中` toggle
- Availability badge, hero CTAs and a CV download (PDF)
- Zig-zag project list with alternating artwork
- Project descriptions in an accessible modal, with links and a focus trap
- Project outlines recolor on hover
- Click sound and a gentle generated ambient pad, with a sound toggle in the header
- Fully responsive

## Project structure

```
.
├─ index.html          # content, sections, project rows, intro, modal
├─ css/
│  └─ style.css        # design tokens, layout, typography, effects
├─ js/
│  └─ script.js        # intro, star field, translations, modal, audio
├─ assets/
│  ├─ cv/              # CV source page + Krishna-Magar-CV.pdf
│  ├─ fonts/           # Instrument Serif (SIL Open Font License)
│  └─ img/             # seven project illustrations + hover masks
├─ README.md
└─ .gitignore
```

## Run locally

A local server is recommended so the self-hosted fonts load correctly.

```bash
npx serve .
```

or, with Python:

```bash
python -m http.server 8080
```

Then open <http://localhost:3000> (serve) or <http://localhost:8080>.

Opening `index.html` directly also works, but some browsers block local font
files over `file://`.

## Customise

- **Name, links, text** — edit `index.html`.
- **Projects** — each row is a `<button class="project">` in `index.html`; the
  matching description (English and Chinese) lives in the `PROJECTS` array in
  `js/script.js`. Add `links` there to change the modal buttons.
- **CV** — edit `assets/cv/cv.html`, then print it to PDF from a browser
  (`Ctrl+P` → Save as PDF, A4, no headers/footers) and replace
  `assets/cv/Krishna-Magar-CV.pdf`.
- **Artwork** — replace `assets/img/work-01.svg` … `work-07.svg`. The matching
  `mask-01.svg` … `mask-07.svg` files control the coloured outline on hover.
- **Colours and sizes** — all tokens are at the top of `css/style.css`
  (`--fs-label`, `--fs-heading`, `--fs-contact`, `--accent-color`, …).

## Deploy

The site is static, so GitHub Pages works well:

1. Push the repository to GitHub.
2. **Settings → Pages**.
3. Source: **Deploy from a branch** → `main` → `/ (root)` → **Save**.
4. Your site appears at `https://<username>.github.io/<repo>/`.

## Font credits

**Instrument Serif** by Rodrigo Fuenzalida, licensed under the
[SIL Open Font License 1.1](assets/fonts/OFL.txt).

## License

Code and artwork © 2026 Krishna Magar.
