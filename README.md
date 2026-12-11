# Krishna Magar — Portfolio

A hand-built personal portfolio: an editorial dark layout with a twinkling star
field, typewriter intro, English-to-Chinese hover translations and a project
detail panel.

No frameworks, no build step. Just HTML, CSS and vanilla JavaScript.

## Features

- One-page layout: Home, About, Projects, Contact
- Instrument Serif display type with self-hosted web fonts
- Animated star field that reacts to the cursor
- Typewriter intro line
- English → Chinese translations on hover (matrix-style reveal)
- Zig-zag project list with alternating artwork
- Project descriptions in an accessible modal
- Project outlines recolor on hover
- Click sound and a gentle generated ambient pad (with a mute toggle)
- Fully responsive

## Project structure

```
.
├─ index.html          # content, sections, project rows, modal
├─ css/
│  └─ style.css        # design tokens, layout, typography, effects
├─ js/
│  └─ script.js        # star field, translations, modal, audio, interactions
├─ assets/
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
  matching description lives in the `PROJECTS` array in `js/script.js`.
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
