---
name: mikomanko
description: "Branch Line: one career drawn as a transit network on cool paper."
colors:
  paper: "#F4F4F1"
  paper-2: "#EAEAE5"
  disc: "#FFFFFF"
  ink: "#121212"
  ink-2: "#44443F"
  ink-3: "#66665F"
  rule: "#D9D9D2"
  rule-strong: "#BDBDB5"
  l-main: "#121212"
  l-net: "#2457E6"
  l-ai: "#E0452B"
  l-web: "#13945F"
  l-tools: "#7A4FD8"
  l-data: "#8C8C85"
typography:
  display:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(4rem, 9.5vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(2.5rem, 5.2vw, 4rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(1.5rem, 2.3vw, 2rem)"
    fontWeight: 900
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  repo:
    fontFamily: "'Overpass Mono', ui-monospace, 'SF Mono', Menlo, monospace"
    fontSize: "clamp(1.375rem, 2.4vw, 1.875rem)"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'kern', 'liga'"
  label:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.6
rounded:
  focus: "2px"
  pill: "999px"
  disc: "50%"
spacing:
  line-w: "8px"
  rail-x: "56px"
  content-x: "140px"
  page-max: "1320px"
  gutter: "clamp(16px, 4vw, 64px)"
  section-gap: "clamp(7rem, 14vw, 11rem)"
  head-gap: "clamp(3rem, 6vw, 5rem)"
  stop-gap: "clamp(4rem, 8vw, 6.5rem)"
  branch-gap: "clamp(3rem, 6vw, 4.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.l-net}"
    textColor: "{colors.paper}"
  text-link:
    textColor: "{colors.ink}"
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
  masthead:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "68px"
    padding: "0 clamp(16px, 3vw, 40px)"
  legend-key:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    height: "36px"
  legend-key-active:
    textColor: "{colors.ink}"
  station:
    backgroundColor: "{colors.disc}"
    rounded: "{rounded.disc}"
    size: "24px"
  station-interchange:
    backgroundColor: "{colors.disc}"
    rounded: "{rounded.disc}"
    size: "36px"
  terminus:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    width: "56px"
    height: "14px"
  project-branch-name:
    textColor: "{colors.ink}"
    typography: "{typography.repo}"
---

# Design System: mikomanko

## Overview

**Creative North Star: "The Branch Line"**

The site draws one career as a transit network. A near-black main line carries the four jobs as stations. Coloured branch lines carry the public repositories, and each colour names one field of work. The reader follows a line from station to station. There is no grid of cards to scan.

Everything on the page is a line, a disc, or a bar with round ends. Lines turn only at 45°. One rail runs the full height of the page, from the bottom of the hero to the Contact terminus, and scroll draws it in ink. Names are heavy Overpass, a face from highway signage, so headings read like platform signs. Text stays in ink tones. Colour belongs to the lines.

Density is low. Large gaps between sections let the rail run long. The page is flat paper, by day or by night: a light theme and a dark theme share one set of tokens. Depth appears in one place: the hero map, a 3D model of the network. There, attention makes depth. Focus lifts one line and fades the others.

**Key Characteristics:**
- Cool paper ground, near-black ink, and five field colours used as graphics only.
- One family, Overpass, in heavy weights. Overpass Mono marks repository names only.
- One continuous rail with stations, branches, and a terminus.
- 45° turns, round caps, and white discs with thick ink rings.
- A flat page. Depth only in the WebGL hero, driven by focus.
- Complete without JavaScript or WebGL, and calm under reduced motion.

## Colors

A cool paper ground, near-black ink, and five field colours that each name one kind of work.

### Primary
- **Line Ink** (#121212, `ink`): All primary text, every heading, the primary button fill, station rings, the filled rail, and the pattern discs. It gives 17:1 on Map Paper.
- **Career Line** (#121212, `l-main`): The main line in the hero map, the "Career" key, and the Architecture & patterns skill line. It has the same value as Line Ink. It is a separate token because the map reads it as a line colour. Patterns are not a field. They run along the main line through every job, so they take its colour.

### Secondary
- **Network Blue** (#2457E6, `l-net`): The .NET & mobile line. It is also the one interaction colour. It marks the focus ring, text selection, the caret, the primary-button hover fill, and the contact-address underline. It also colours hover text on map labels and the contact address. It gives 5.32:1 on Map Paper, so it is legible as hover text.

### Tertiary
- **Signal Red** (#E0452B, `l-ai`): The AI & agents line. It gives 3.77:1 on Map Paper. Graphics only.
- **Track Green** (#13945F, `l-web`): The web & scripting line. It gives 3.51:1 on Map Paper. Graphics only.
- **Depot Violet** (#7A4FD8, `l-tools`): The tools & delivery line. It gives 4.84:1 on Map Paper. Graphics only.
- **Ballast Grey** (#8C8C85, `l-data`): The data field. It has no map line and no project branch. It appears only on the Data skill line and in Stack swatches. It gives 3.07:1, just above the 3:1 floor for graphics. Do not make it lighter.

### Neutral
- **Map Paper** (#F4F4F1, `paper`): The page ground, the scrolled masthead fill, button text, the halo behind map labels, the `theme-color`, and the favicon tile.
- **Shaded Paper** (#EAEAE5, `paper-2`): The scrollbar track only.
- **Station Disc** (#FFFFFF, `disc`): Station disc fill, wordmark discs, pattern discs, and the disc cores and trains in the hero map.
- **On Accent** (#FFFFFF, `on-accent`): Text on the Network Blue selection highlight.
- **Graphite** (#44443F, `ink-2`): Second-level text: the hero intro, section leads, stop and project descriptions, and line keys at rest. It gives 8.89:1.
- **Pencil** (#66665F, `ink-3`): Third-level text: project metadata, stop metadata, the "Stack" and "Patterns" labels, the hero hint, the quote caption, and the footer. It gives 5.25:1.
- **Unbuilt Track** (#D9D9D2, `rule`): The rail before scroll fills it, the text-link underline at rest, the footer top rule, the rule above each stop's stack, and the scrolled masthead hairline.
- **Unreached Grey** (#BDBDB5, `rule-strong`): Station rings and the terminus bar before the scroll-drawn rail reaches them.

### Dark Theme
The dark theme swaps the token values and keeps every rule. It follows `prefers-color-scheme` until the reader picks a theme with the masthead toggle. The choice is saved in `localStorage` and set as `data-theme` on the root element before the first paint.

- **Night Paper** (#121311, `paper`, also `disc` and `on-accent`): the ground, the station disc fill, and text on the selection highlight. Stations read as dark cores in light rings.
- **Night Ink** (#ECECE6, `ink` and `l-main`): text and the career line. It gives 15.7:1 on Night Paper.
- **Graphite** #B9B9B1 (9.4:1) and **Pencil** #8F8F87 (5.7:1) for second- and third-level text.
- **Unbuilt Track** #2B2C28 and **Unreached Grey** #4A4B44 for the rail and unreached stations. **Shaded Paper** is #1C1D1A.
- Brighter lines: Network Blue #6D96FF (6.6:1), Signal Red #FF6E52 (6.8:1), Track Green #2FC489 (8.3:1), Depot Violet #A887FF (6.7:1), Ballast Grey #85857E (5.0:1).
- The hero map reads its colours from the tokens and recolours when the theme changes. The ground shadow uses `--map-shadow`: 0.13 by day, 0.5 by night.

### Named Rules
**The One Field Rule.** Each line colour names one field of work. That name holds in every place: map, key, branch, swatch, and skill line. A branch meets the career line only at a job that used that field.

**The Graphics-Only Rule.** Line colours draw lines, swatches, discs, and underlines. They never colour text at rest. Signal Red, Track Green, and Ballast Grey fail 4.5:1 on Map Paper.

**The Blue Signal Rule.** Network Blue is the only colour for interaction state. No other line colour shows hover, focus, or selection.

## Typography

**Display Font:** Overpass (with ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif)
**Body Font:** Overpass (same stack)
**Label/Mono Font:** Overpass Mono (with ui-monospace, "SF Mono", Menlo, monospace), for repository names only

**Character:** One signage family carries the whole page. Weight does the work: 900 for names, 800 for short emphatic lines, 700 for links and labels, and 400 to 500 for running text.

### Hierarchy
- **Display** (900, clamp(4rem, 9.5vw, 6rem), line-height 0.9, -0.035em): The hero name and the 404 heading. At 640px and below it is clamp(3.5rem, 17vw, 4.5rem). On short screens (760px tall or less, wider than 860px) it is clamp(3.5rem, 8vw, 5rem).
- **Headline** (900, clamp(2.5rem, 5.2vw, 4rem), line-height 1, -0.03em): Section titles. Each one sits on a station on the rail.
- **Title** (900, clamp(1.5rem, 2.3vw, 2rem), line-height 1.15, -0.02em): Employer names at each stop. The job title under the name is 800 at 1.125rem, -0.01em.
- **Repo** (Overpass Mono 600, clamp(1.375rem, 2.4vw, 1.875rem), line-height 1.5, -0.02em): Repository names on project branches. Nothing else.
- **Lead** (400, 1.1875rem, line-height 1.6): Section leads and the 404 message, in Graphite, 52ch at most. The summary that opens each stop uses the same size in Line Ink, with line-height 1.55 and 60ch at most.
- **Body** (400, 1.0625rem, line-height 1.6, `kern` and `liga` on): Work-item and project descriptions in Graphite, and the hero intro. Running text stays between 44ch and 64ch.
- **Label** (700, 0.875rem): Line keys, stack and pattern names, stop metadata, and project metadata with tabular figures. The footer and the hero hint use the same size at 500.

Other fixed sizes: the hero tagline is 1.125rem at 800. Nav links are 0.9375rem at 700. Skill line names and work-item names are 1.0625rem at 900. The quote is clamp(1.375rem, 2.6vw, 1.875rem) at 700 with balanced wrap.

### Named Rules
**The Heavy Sign Rule.** Every name and heading uses Overpass 900 with negative tracking, from -0.02em to -0.035em. Size and weight make the hierarchy, not a second face.

**The Code Name Rule.** Overpass Mono marks repository names only, because they are code identifiers. Employers, skills, and tech names stay in Overpass.

**The Ink Tone Rule.** Secondary text steps down in ink tone, not in hue: Graphite for leads and descriptions, Pencil for metadata, captions, and hints.

## Layout

The page is one column of sections on a vertical rail. The network container sits in the centre, 1320px wide at most (`page-max`). The rail's centre sits 56px (`rail-x`) from the container's left edge. Content starts at 140px (`content-x`). The rail is 8px wide (`line-w`). The right gutter is clamp(16px, 4vw, 64px). At 640px and below, the rail moves to 22px, content moves to 56px, and the line becomes 6px.

Sections are clamp(7rem, 14vw, 11rem) apart, and the same gap sits above the first section. A section head is 760px wide at most, with clamp(3rem, 6vw, 5rem) below it.

- **Hero:** one full viewport (100svh). The copy anchors to the bottom left at the gutter, 500px wide at most, clamp(32px, 8vh, 88px) above the bottom edge. On wide screens (aspect 1.05 or more) the map fits into the space right of the copy. On narrow screens the map runs edge to edge near the top, and the copy sits below it. The hint sits at the bottom right, only above 860px and only with WebGL.
- **Experience:** each stop is a two-column grid, 5fr for the name and 7fr for the body, with a 24px by clamp(32px, 5vw, 80px) gap. Stops are clamp(4rem, 8vw, 6.5rem) apart. Above 860px the name column is sticky, 104px from the top. At 860px and below the columns stack. The body has three parts: a summary, a grid of two to six work items, and a stack block 44px below them. The work grid has two columns with a 36px by 40px gap, 40px below the summary. At 640px and below it has one column with a 28px gap. A 1px Unbuilt Track rule and 24px of space sit on top of the stack block.
- **Projects:** one column. Each branch is 820px wide at most. Branches are clamp(3rem, 6vw, 4.5rem) apart.
- **Skills:** six parallel lines in three equal columns with a 56px by 32px gap. Two columns at 860px and below. One column at 640px and below.
- **Footer:** a 1px Unbuilt Track rule on top, with content aligned to the content column.

### Named Rules
**The One Rail Rule.** Every section hangs on the same rail. A section title sits on an interchange station. Entries sit on smaller stations or branch off at 45°. The rail ends at a terminus bar in the last section.

## Elevation & Depth

The page is flat. No element has a drop shadow, a card, or a gradient. Two shadow values exist, and neither one lifts a surface. Depth lives only in the WebGL hero map. There, a soft sun shadow grounds the tubes and pucks, and focus lifts one line off the plane.

### Shadow Vocabulary
- **Masthead hairline** (`box-shadow: 0 1px 0 var(--rule)`): It shows only after 24px of scroll, when the masthead fills with Map Paper. It acts as a rule, not a lift.
- **Label halo** (`text-shadow: 0 0 3px var(--paper), 0 0 3px var(--paper), 0 0 6px var(--paper)`): It keeps HTML map labels legible where they cross a line.
- **Map ground shadow** (Three.js `ShadowMaterial`, `#1a1a14` at 0.13 opacity, PCF soft shadows): The only cast shadow in the system. It falls from a sun at (-10, 26, 14) onto the paper plane.

### Named Rules
**The Flat Paper Rule.** Surfaces on the page never lift. The rail, weight, and space make the order, not shadows.

**The Depth Through Focus Rule.** In the hero map, focus makes depth. The active line lifts 1.5 map units. Other branches fade to 0.16 opacity, and the career line fades to 0.34. Labels on faded lines drop to 0.35.

## Shapes

The form language is transit-map geometry: strokes, discs, and bars with round ends. Lines run horizontal, vertical, or diagonal. A corner gets a small round join (`stroke-linejoin: round` in SVG, a 0.3-unit fillet in 3D).

Bars have fully round ends. The rail is 8px with an 8px radius. Key and work-item bars are 28×6px, stack swatches are 14×5px, and the nav underline is 3px. The terminus bar is 56×14px (36×10px on mobile, 72×14px on the 404 page).

Stations are white discs with a thick ink ring of about a quarter of the diameter. Stops use 24px with a 6px ring. Section titles use 36px with an 8px ring. Project branch points use 22px with a 6px ring. Skill stops use 20px with a 4px ring, scaled to 0.75. Pattern discs use 11px with a 3px ring. Controls are full pills (999px). The focus ring has a 2px radius. The favicon is the only tile: a 40px Map Paper square with a 9px radius behind the M mark.

### Named Rules
**The Round Cap Rule.** Every bar drawn on the page ends round. Its radius equals its thickness.

**The 45° Rule.** A line changes direction by 45° at a time. Lines can cross the main line square at a station, but a single line never bends more than 45° at one corner.

## Components

### Buttons
Solid, round, and quiet until touched.
- **Shape:** full pill (999px).
- **Primary:** Line Ink fill, Map Paper text, Overpass 800 with 0.01em tracking, 48px minimum height, 0 24px padding.
- **Hover / Focus:** the fill changes to Network Blue in 0.2s. A press scales the button to 0.97 on the ease-out curve. Keyboard focus shows a 3px Network Blue ring with a 3px offset.
- **Text link (secondary action):** Overpass 700 with a 2px underline 0.3em below the text. The underline is Unbuilt Track at rest and takes the text colour on hover. A primary button pairs with one text link, 28px apart.
- **Skip link:** a Line Ink pill with Map Paper text and 10px 16px padding. It slides into view on focus.

### Line Keys
A map key that also works as a control.
- **Style:** no box and no border. A round-ended swatch (28×6px, 20px wide on mobile) in the line colour, then the field name in the Label style, in Graphite.
- **State:** hover, focus, and pressed turn the text Line Ink and stretch the swatch to 1.25× from the left. Hover and focus lift the line in the hero map. A tap or a click pins the line (`aria-pressed`) until the next tap.
- **Stack and pattern chips:** each stop ends with two rows. "Stack" in Pencil lists the technologies, each led by a 14×5px swatch in its field colour. "Patterns" lists the architecture and practice patterns, each led by a white pattern disc with an ink ring. These chips are not interactive.

### Navigation
A clear bar that turns to paper when the page moves.
- **Masthead:** fixed, 68px tall (60px on mobile), with clamp(16px, 3vw, 40px) side padding. It is transparent over the hero. After 24px of scroll it fills with Map Paper and shows the hairline.
- **Wordmark:** the M mark (34×29px) and "mikomanko" in Overpass 900, 1.125rem, -0.02em. The mark redraws the old dot logo as a route: an ink line in an M shape with five white station discs. The same mark on a Map Paper tile is the favicon. At 640px and below the text hides visually and the mark stays.
- **Links:** Overpass 700 at 0.9375rem (0.875rem on mobile). A 3px Line Ink bar with round ends grows from the left in 0.35s on the ease-out curve. It shows under the link on hover and under the section in view (`aria-current`).

### Stations and Rail (signature)
The spine of the page.
- The rail is Unbuilt Track at rest. As the reader scrolls, Line Ink fills it from the top to a point 60% down the viewport.
- Stations stay Unreached Grey until the ink reaches them. Then they turn ink in 0.4s.
- Section titles sit on interchange stations. Contact sits on the terminus bar, where the rail ends.
- Each stop lists its work as items: a 28×6px bar in the field colour, a name, and one or two plain sentences in Graphite. The bar ties each item to one line of the map.
- Work items say what was built and with which stack. They leave out implementation detail, such as class names and library internals.

### Project Branch (signature)
A repository leaves the rail on its own line.
- A 7px stroke in the field colour leaves the rail at 45° and turns level into the entry (SVG path `M0 0 L40 40 H72`, round caps).
- A 22px white branch-point disc with a 6px ink ring marks the start of the name.
- The repository name uses the Repo style, with an arrow icon at 0.35 opacity. The whole entry is the link target.
- The description is Graphite, 64ch at most. Metadata uses the Label style in Pencil, with tabular figures and 4px dot separators.
- **Hover / Focus:** the disc fills with the line colour and grows to 1.18×. The name moves 8px right. The arrow goes to full opacity and moves 2px up and right. The branch stroke draws again in 0.7s.

### Skill Lines (signature)
Parallel lines, one for each field, and one ink line for architecture and patterns.
- A 6px vertical line in the field colour, with round ends.
- Each skill is a stop: a white disc with an ink ring, 20px with a 4px ring, scaled to 0.75. Stops are 14px apart, in body text at 500.
- The line name is Overpass 900 at 1.0625rem, above the line.

### Hero Network Map (signature)
The whole career in one picture, in 3D.
- **Scene:** a Three.js model fills the hero. It draws each line as an extruded tube on the paper plane. An orthographic camera looks down at a 56° polar angle and a -24° azimuth at rest.
- **Parts:** stations are ink pucks with a white core. Every job is a larger interchange puck. A line ends in a bar across the line (a terminus) or in a round cap. White pill trains with an ink outline run each finished line at 2.2 map units per second.
- **Labels:** HTML labels float on the stations with the label halo. Career labels run along the main line at its angle, in 0.9375rem at 800. They sit on the south side and end at their station. A label with `is-north` sits centred on its station, on the north side. CodeTank uses it, because the Rockstar Games label fills the south side there, and the branches from Rockstar Games fill the north side further east. Repository labels sit beside their station in 0.8125rem at 700. Hover turns a label Network Blue. When the map draws at less than 20px per map unit (phones, tablets, and small laptops), the label layer gets `is-compact`: only the career labels show, at 0.75rem.
- **Motion:** lines draw in on load, 1.3s each, with a 0s to 1.0s stagger. The cursor tilts the camera. Scroll turns the view toward top-down and zooms in 18%.
- **Focus:** a key or a label lifts its line, as The Depth Through Focus Rule sets.
- **Fallback:** without WebGL2, a flat SVG of the same map shows, and the labels and the hint stay hidden.

### Theme Toggle
A station disc, half filled, at the right end of the masthead.
- A 36px round button (32px at 420px and below) with a 20px icon in Line Ink. Hover turns it Network Blue.
- `aria-pressed` is true in the dark theme. The icon turns 180° between themes.
- Without JavaScript the toggle stays hidden, and the system setting applies.

### Terminus
The end of the line is the contact.
- The Contact title sits on the terminus bar, where the rail ends. The email address is the largest link on the page: Overpass 900, clamp(2rem, 6.4vw, 5.25rem), -0.035em, with a 0.08em Network Blue underline. Hover turns the text Network Blue.
- The quote below it uses Overpass 700 at clamp(1.375rem, 2.6vw, 1.875rem), balanced wrap, 34ch at most. Its caption is Pencil.
- The 404 page uses the same terminus: a 72×14px ink bar, a Display heading, a Lead line, and a primary button.

The system has no cards and no form inputs.

## Do's and Don'ts

### Do:
- **Do** set names and headings in Overpass 900 with negative tracking (-0.02em to -0.035em), in Line Ink (#121212) on Map Paper (#F4F4F1).
- **Do** give a new field its own line colour. Use that colour for that field in every place: map, key, branch, swatch, and skill line.
- **Do** hang new sections on the one rail. Put an interchange station on the title, and a smaller station or a 45° branch on each entry.
- **Do** end every drawn bar with a round cap whose radius equals its thickness.
- **Do** show hover, focus, and selection in Network Blue (#2457E6). Use a 3px focus ring with a 3px offset.
- **Do** keep the page complete without JavaScript or WebGL: a full ink rail, ink-ringed stations, and the flat SVG map.
- **Do** honour `prefers-reduced-motion`: no draw-in, no trains, no tilt or sway, and near-zero transitions.

### Don't:
- **Don't** colour text at rest with a line colour. Signal Red (3.77:1), Track Green (3.51:1), and Ballast Grey (3.07:1) fail 4.5:1 on Map Paper.
- **Don't** give a line colour a second meaning. The interaction role of Network Blue is the only exception.
- **Don't** set anything except repository names in Overpass Mono.
- **Don't** put content in cards, panels, or boxes. Don't add gradients or drop shadows to page elements.
- **Don't** bend a line more than 45° at one corner, and don't draw free curves.
- **Don't** hard-code a colour. Use a token, so the dark theme can change it. The 3D map reads its colours from the same tokens.
