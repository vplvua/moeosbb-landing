# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Landing page for Moe OSBB - a service for condominium associations, real estate management companies, and independent accountants. Built with vanilla JavaScript, HTML5, and CSS3 using Parcel as the build tool.

**Domain note:** OSBB (ОСББ) is a Ukrainian legal entity — "Об'єднання співвласників багатоквартирного будинку" (condominium / homeowners association). All copy is in Ukrainian.

## Development Commands

### Development
```bash
npm run dev          # Clean and start dev server (localhost:1234)
npm start            # Start dev server only (no clean)
```

### Build
```bash
npm run build        # Production build to dist/
npm run clean        # Remove dist/ and .parcel-cache/
```

### SVG Sprites
```bash
npm run generate-sprite   # Generate sprite from svg/ directory
```

## Architecture

### Component-Based System

The project uses a component-based architecture where each component (header, footer, logo, home) is self-contained with its own HTML, CSS, and JS files. Components are dynamically loaded and initialized.

**Component Initialization Pattern:**
- Each component exports an async `init*` function (e.g., `initHeader()`, `initFooter()`)
- Components fetch their HTML templates using `fetch(new URL("./component.html", import.meta.url))`
- Components inject HTML into designated container elements in the main HTML file
- All components are initialized in `src/scripts/main.js` after the sprite loads

**Main initialization flow:**
1. `loadSprite()` - Load SVG sprite into DOM
2. `Promise.all([initHeader(), initFooter(), initHome()])` - Initialize all components in parallel
3. `initAnimations()` - Set up intersection observers for scroll animations

**Adding a new top-level component (recipe):**
1. Create `src/components/<name>/<name>.{html,css,js}` with an exported `async function init<Name>()`.
2. Add a `<div id="<name>-container"></div>` to `src/index.html` (and any other page that needs it).
3. Register the component's CSS in `src/styles/main.css` (imports are not auto-discovered).
4. Import and call the new `init` inside the `Promise.all([...])` in `src/scripts/main.js`.

**Logo is the exception:** `initLogo(containerSelector)` takes an explicit container selector and is called from `header.js` after the header HTML is injected — not from `main.js`. Use the same pattern if you need a sub-component embedded inside another component.

### SVG Sprite System

**Location:** Individual SVG files live in `svg/` at the **project root** (not `src/svg/`); the compiled sprite is written to `src/assets/svg/sprite.svg`. The path is hardcoded in `generate-sprite.js` as `../../svg` relative to that script.

**Generation Process:**
- Node.js script at `src/scripts/generate-sprite.js` uses `svg-sprite` package
- Reads SVGs from `svg/` directory, outputs to `src/assets/svg/sprite.svg`
- Must run `npm run generate-sprite` after adding new SVG files

**Usage Pattern:**
```javascript
import { addIcon } from "../../scripts/sprite";
const icon = addIcon("icon-name", "optional-class");
// Returns SVG element with <use> referencing sprite
```

The sprite is loaded once on page initialization and injected into the DOM as a hidden element, allowing all icons to reference it via `<use>` elements.

### Parcel Configuration

`.parcelrc` extends `@parcel/config-default` and registers the default reporter (`"..."`) — no custom transformers or static-copy plugins are configured. The dev script globs `src/*.html`; the build script names `src/index.html` and `src/dashboard.html` as entries, and `about.html` / `contact.html` are built because the header links to them (listing a linked page as an entry too makes Parcel fail with "Bundles must have unique name"). A new page must be either linked from an existing page or added to the build script. `browserslist` excludes browsers Parcel cannot classify as ES-module capable (`op_mini`, `and_uc`, `kaios`) — otherwise it emits a second legacy bundle and the same error. Today only `index.html` is wired up to `main.js` — the other pages exist as scaffolds. Build output uses `--public-url ./` for relative paths so the `dist/` is portable.

### CSS Architecture

`src/styles/main.css` is the single stylesheet linked from HTML. It imports the global layers in order (`variables.css` → `typography.css` → `buttons.css`) followed by every component's CSS (`components/<name>/<name>.css`). When adding a new component, register its CSS file in `main.css` — components do not auto-discover.

### Animation triggers (current map)

Observed in `src/scripts/animations.js` — keep this in sync if you add new triggers:

| Selector | Class added on intersect |
| --- | --- |
| `.animate-fade` | `.fade-in-visible` |
| `.animate-left` | `.slide-from-left` |
| `.animate-right` | `.slide-from-right` |
| `.month` | `.slide-up-visible` |
| `.year` | `.slide-up-visible-delayed` |
| `.benefits-list-item` | `.slide-up-benefits` (staggered, 0.2s × index) |
| `.accountants-benefits-item` | `.slide-up-benefits` (staggered, 0.2s × index) |
| `.residents-cabinet-card` | `.slide-up-benefits` (staggered, 0.2s × index) |
| `.numbers-content-section` | `.slide-numbers` (staggered, 0.2s × index) |
| `.price` | `.slide-up-visible` |

Elements are unobserved on first hit — animations are one-shot.

## Key Files

- `src/scripts/main.js` - Application entry point, orchestrates component initialization
- `src/scripts/sprite.js` - SVG sprite loading and icon creation utilities
- `src/scripts/animations.js` - Intersection observer-based scroll animations
- `src/scripts/generate-sprite.js` - Build-time SVG sprite generation script
- `src/styles/variables.css` - CSS custom properties (colors, spacing, etc.)
- `src/styles/main.css` - Main stylesheet that imports all other styles

## Important Notes

- The project uses Ukrainian language (`lang="uk"`) in HTML
- External libraries: normalize.css (included), Leaflet.js and Chart.js (mentioned in README but not yet implemented)
- Scroll position is preserved in sessionStorage during page reload (see `home.js`)
- Pricing section has tab switching between monthly/yearly pricing (see `initPriceTab()` in `home.js`)
- Hero image has parallax-style scale effect on scroll (desktop only, viewport width >= 992px)

## Conventions

Design tokens live in `src/styles/variables.css` and mirror the Моє ОСББ design system (https://claude.ai/artifact/DcTS2LyWP36y9Xz6PSHiHg) — same names, same values. The design system is the source of truth: reuse tokens instead of hardcoding values, and when a new value is needed, add it to both places rather than inline.

- **Colors:** `--primary-color` (CTAs, interactive), `--secondary-color` (accents: icons, badges — never a background for light text), semantic `--success/warning/info/danger-color`, neutral scale `--neutral-01` (white) … `--neutral-07` (darkest). Global `p` is `--neutral-06` and `h3` is `--neutral-07`; set a color in a component only to deviate. Surfaces: `--neutral-01`, `--neutral-02`, `--background-color`.
- **Typography:** Inter variable font (`InterVariable.woff2`, weights 100–900) via `--font-sans`. Use `--font-size-*`, `--line-tight/snug/normal/relaxed` and `--tracking-display/h2/body`; h1/h2 fills are `--gradient-h1` / `--gradient-h2`.
- **Radii, shadows, borders:** `--radius-sm/md/lg/xl/hero/pill`, `--shadow-card/hover/pop/tab`, `--border-hairline`, `--border-input`, `--device-bezel`.
- **Spacing:** multiples of `--spacing-unit` (4px) via `calc(var(--spacing-unit) * N)`; sections use `--section-padding` (60px → 80px → 128px).
- **Breakpoints:** mobile-first with `@media (min-width: …)` at 576 / 768 / 992 / 1200px; `max-width` queries use 575 / 767 / 991 / 1199px so ranges never overlap. The `--bp-*` variables document these values but cannot be used inside media queries — write the pixel value.
- **Layout:** `.container` (max `--container-width`, 1296px); flexbox with `gap` rather than margins between items.
- **Class naming:** kebab-case, BEM-ish by concatenation — `.block`, `.block-element`, `.block-element-subelement`; modifiers and states are a second class (`.button.primary`, `.burger-menu.active`). Component CSS uses native nesting under the component's root class.
- **Buttons** (`src/styles/buttons.css`): `.button` plus `.primary`, `.outline`, `.link`, `.secondary`, `.small`. Keep `:hover`, `:active`, `:focus-visible` and `:disabled` states when adding a variant.
- **Animations:** entrance keyframes use `var(--ease-bounce-soft)`; short hover/menu transitions use plain `ease`. Animate only `transform` and `opacity`.
- **JS:** vanilla ES modules, no framework, camelCase; 2-space indentation everywhere (Prettier config in `.prettierrc`).
- **Files:** kebab-case; images in `src/assets/images/`, fonts (Inter, local) in `src/assets/fonts/`.
- **Constraints:** static site, no backend; browser support per `browserslist` in `package.json`; no automated tests — verify manually with `npm run dev` and a clean `npm run build`.

## Scope Confirmation

Before implementing any changes, explicitly confirm the scope of work with the user. Do not start editing files until all implementation details have been clarified and approved.

- Restate the task in your own words: which files/components are affected, what behavior changes, and what is explicitly out of scope.
- List any assumptions you are making and ask the user to confirm or correct them.
- Surface ambiguities, edge cases, and trade-offs (e.g., affected pages, shared state, API contracts, UX details) and get a decision before proceeding.
- Wait for an explicit confirmation ("yes", "go ahead", "proceed", or equivalent) before running Edit/Write tools.
- If during implementation the scope expands or new questions arise, pause and re-confirm rather than deciding unilaterally.