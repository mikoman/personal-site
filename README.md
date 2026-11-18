# mikomanko.io

The personal site of Miko Manko, a .NET software engineer in Edinburgh.

The site is one static page with no build step. The career is drawn as a transit network. Each employer is a station on the main line, and each public GitHub project branches off it. The hero map is a 3D scene made with [Three.js](https://threejs.org/).

## Structure

```text
site/
├── index.html            # All page content
├── 404.html              # Page-not-found screen
├── favicon.svg           # The "M" mark, drawn as stations on a line
└── assets/
    ├── css/site.css      # Tokens, layout, and components
    └── js/
        ├── main.js       # Masthead, scroll-drawn rail, active nav, key events
        └── network.js    # 3D transit map in the hero
netlify.toml              # Publishes site/ with no build command
PRODUCT.md                # Audience, purpose, and content rules
DESIGN.md                 # Visual system: colours, type, components, motion
```

## Run it locally

Serve the `site` folder with any static server:

```bash
python3 -m http.server 8000 --directory site
```

Then open <http://localhost:8000>. Use a server and not `file://`, because the page loads ES modules.

## Edit the content

All text is in `site/index.html`.

- **Experience:** add or edit an `<li class="stop">` in the `#experience` section. A stop has a summary (`.stop-summary`), work items (`<ul class="work">`), and a stack block (`<dl class="stack">`).
  - Give each work item the colour of its field through `style="--line: var(--l-net)"`.
  - Keep each work item to a short name and one or two sentences about what you built.
  - Give each item in the "Stack" row a field colour. Items in the "Patterns" row (`.chips.is-patterns`) take no colour.
- **Projects:** copy an `<li class="branch">` in the `#projects` section. Set its `--line` colour and its GitHub link.
- **Skills:** edit the `<ul class="line-stops">` lists in the `#skills` section.
- **Hero map:** stations and line shapes are in the `LINES` and `STATIONS` arrays at the top of `site/assets/js/network.js`. Each station needs a matching `<a class="map-label" data-station="...">` in `index.html`. The SVG inside `.hero-map` is the flat fallback for browsers without WebGL. Update it when you change the map.

Line colours:

| Token | Use |
|---|---|
| `--l-main` | Career (the main line), and architecture and patterns |
| `--l-net` | .NET and mobile |
| `--l-ai` | AI and agents |
| `--l-web` | Web and scripting |
| `--l-tools` | Tools and delivery |
| `--l-data` | Data (skills only, not on the hero map) |

A branch line meets the main line at the job where that field was used. If you add a project or a job, keep that rule true.

## Themes

The site has a light theme and a dark theme. It follows the system setting until the reader picks a theme with the toggle in the header. The choice is saved in the browser.

All colours are CSS tokens in `site/assets/css/site.css`. The dark values are in the `prefers-color-scheme: dark` block and in the `:root[data-theme="dark"]` block. Keep the two blocks the same. The 3D map reads the same tokens.

## Deploy

Netlify reads `netlify.toml`. It publishes `site/` as it is, with no build step. A push to `main` starts a deploy.

## Behaviour without WebGL or JavaScript

- Without WebGL, the hero shows a flat SVG version of the map.
- Without JavaScript, all content stays readable, and the rail shows at full length.
- With `prefers-reduced-motion`, the map does not animate and the trains do not run.
- Without JavaScript, the theme toggle is hidden and the system setting chooses the theme.
