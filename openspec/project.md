# Project Context

## Purpose
Moe OSBB is a landing page for an online service designed for condominium associations (OSBB), real estate management companies, and independent accountants. The landing page serves to introduce the service, showcase its features, and provide contact information for potential users.

## Tech Stack
- **HTML5** - Semantic markup for all pages
- **CSS3** - Modern styling with CSS custom properties
- **JavaScript (ES6+)** - Client-side interactivity and component loading
- **Parcel 2.x** - Zero-config bundler for development and production builds
- **normalize.css** - CSS reset for cross-browser consistency
- **Leaflet.js** - Interactive maps (used on contact page)
- **Chart.js** - Data visualization (used on dashboard page)
- **SVG Sprite** - Icon management system with custom generator
- **Inter Font Family** - Typography (Regular, Bold, ExtraBold, Black, Italic)

## Project Conventions

### Code Style
- **File Organization**: Component-based structure with co-located HTML, CSS, and JS files
- **Naming Conventions**:
  - Files: kebab-case (e.g., `footer.html`, `main.css`)
  - CSS classes: kebab-case (e.g., `.header-nav`, `.btn-primary`)
  - JavaScript: camelCase for variables/functions, PascalCase for constructors
- **Indentation**: 2 spaces (no tabs)
- **CSS Organization**:
  - `variables.css` - CSS custom properties for colors, spacing, breakpoints
  - `typography.css` - Text styling and font rules
  - `font.css` - Font-face declarations
  - `buttons.css` - Reusable button styles
  - `main.css` - Global styles and layout
  - Component-specific CSS in component folders

### CSS Conventions

#### CSS Custom Properties (Variables)
All design tokens are defined in `variables.css` using CSS custom properties:

**Color System**:
- Primary colors: `--primary-color` (#4c3dff), `--primary-color-hover` (#4232f9)
- Secondary: `--secondary-color` (#2ad590)
- Semantic colors: `--success-color`, `--warning-color`, `--info-color`, `--danger-color`
- Neutral scale: `--neutral-01` (white) through `--neutral-07` (dark, #0c1523)
- Background: `--background-color` (#f3f7fa)
- Gradients: `--gradient-01` for dark gradients

**Spacing System**:
- Base unit: `--spacing-unit: 4px`
- All spacing uses multiples: `calc(var(--spacing-unit) * N)`
- Section padding: `--section-padding` (responsive: 60px → 80px → 128px)

**Typography Scale**:
- Base font size: `--font-size-base: 1em` (16px)
- Headings: `--font-size-h1` (2.5rem), `--font-size-h2` (2rem), `--font-size-h3` (1.75rem)

**Responsive Breakpoints**:
- Small: `--breakpoint-sm: 576px`
- Medium: `--breakpoint-md: 768px`
- Large: `--breakpoint-lg: 992px`
- Extra Large: `--breakpoint-xl: 1200px`

**Container & Layout**:
- Max width: `--container-width: 1296px`
- Icon sizes: `--icon-normal-size: 16px`, `--icon-large-size: 24px`

#### Design Patterns

**1. BEM-like Naming Convention**:
```css
.component {}                    /* Block */
.component-element {}            /* Element */
.component-element-subelement {} /* Nested element */
.component.modifier {}           /* Modifier */
```

Examples:
- `.hero-content-block`
- `.features-benefits-content-title`
- `.button.primary`, `.button.outline`

**2. Component Scoping with Nesting**:
Components use CSS nesting syntax (native or via preprocessor):
```css
.hero {
  .hero-content {
    .hero-content-block {
      /* Nested styles */
    }
  }
}
```

**3. Mobile-First Responsive Design**:
- Base styles target mobile (< 576px)
- Progressive enhancement via `@media (min-width: X)`
- Breakpoint ranges: 576px, 768px, 992px, 1200px
- Key responsive patterns:
  - Stack on mobile → horizontal on desktop
  - Smaller padding/spacing on mobile
  - Typography scales up through breakpoints

**4. Button System**:
Five button variants with consistent states:
- `.button.primary` - Main CTA with gradient hover effect (desktop only)
- `.button.outline` - Secondary action with border
- `.button.link` - Text-style button with underline on hover
- `.button.secondary` - Alternative solid button
- `.button.small` - Compact button variant

All buttons support: `:hover`, `:active`, `:focus`, `:focus-visible`, `:disabled`

**5. Typography Patterns**:
- Gradient text on headings: `background-image` + `background-clip: text` + `-webkit-text-fill-color: transparent`
- Responsive font sizes defined at breakpoints (mobile → tablet → desktop)
- Letter spacing: Typically `-0.3px` for body, tighter for headings
- Line heights: 1.6-1.7 for body, 1.0-1.2 for headings

**6. Animation System**:
All animations use `cubic-bezier(0.34, 0.15, 0.3, 0.95)` easing:

- **Fade In**: `.fade-in-visible` - opacity 0 → 1
- **Slide Up**: `.slide-up-visible` - translateY(70px) → 0, with staggered delays
- **Slide Horizontal**: `.slide-from-left`, `.slide-from-right` - horizontal entrance
- **Slide Numbers**: `.slide-numbers` - translateX(-30px) → 0
- **Bounce**: For icon animations (translateY bounce effect)

Initial state uses utility classes: `.animate-fade`, `.animate-left`, `.animate-right`

**7. Layout Patterns**:
- **Flexbox-centric**: Nearly all layouts use `display: flex`
- **Container Pattern**: `.container` with max-width and auto margins
- **Content Blocks**: Semantic wrapper divs like `.hero-content`, `.features-content`
- **Gap-based spacing**: Use `gap` property instead of margins between flex items
- **Responsive gaps**: Adjust gap values at breakpoints

**8. Color Usage Patterns**:
- Primary color for CTAs and interactive elements
- Secondary color for accents (icons, badges)
- Neutral scale for text hierarchy (07 for headings, 06 for body, 05 for muted)
- Background layers: `--neutral-01` (white), `--neutral-02` (light gray), `--background-color` (off-white)

**9. State Management in CSS**:
- Active states: `.burger-menu.active`, `.main-nav.active`
- Visibility classes: `.slide-up-visible`, `.fade-in-visible`
- Conditional display: Elements hidden with `display: none`, shown with animation classes

**10. Accessibility Patterns**:
- Focus states always defined (`:focus`, `:focus-visible`)
- Outline offset for better visibility: `outline-offset: 2px`
- Remove default outline with `:focus`, add custom with `:focus-visible`
- Disabled states clearly styled and cursor changed to `not-allowed`

#### CSS Best Practices in Use
1. **Box Model**: `box-sizing: border-box` globally
2. **Smooth Scrolling**: `scroll-behavior: smooth` on html
3. **Transition Performance**: Prefer `transform` and `opacity` for animations
4. **Will-change**: Used sparingly on animated elements (`.hero-image-block`)
5. **Z-index Management**: Minimal z-index usage, component-scoped values
6. **Vendor Prefixes**: `-webkit-` prefixes for text clipping and background-clip

### Architecture Patterns
- **Component-Based Architecture**: Each UI component lives in its own folder with HTML, CSS, and JS
- **HTML Includes**: Components use separate HTML files that are loaded/injected into pages
- **Modular JavaScript**: Scripts are split by concern:
  - `main.js` - Entry point and initialization
  - `sprite.js` - SVG sprite helper functions
  - `animations.js` - Animation utilities
  - Component-specific JS in component folders
- **Asset Management**:
  - Fonts: `/src/assets/fonts/`
  - Images: `/src/assets/images/` (organized by page/section)
  - SVG Icons: `/src/assets/svg/sprite.svg` (generated from individual SVGs)
- **Multi-Page Application**: Separate HTML files for different sections (home, about, contact, dashboard)
- **Build Process**: Parcel handles bundling, optimization, and asset transformation

### Testing Strategy
Currently no automated testing framework is in place. Testing is performed manually through:
- Browser testing during development (`npm run dev`)
- Visual inspection after builds (`npm run build`)
- Cross-browser compatibility checks

### Git Workflow
- **Branch Strategy**: Feature branches with descriptive names (e.g., `openspec/feature/home-page`)
- **Commit Conventions**: Not strictly defined; use clear, descriptive commit messages
- **Development Flow**:
  1. Create feature branch
  2. Develop with `npm run dev`
  3. Build and verify with `npm run build`
  4. Commit changes
  5. Merge to main branch

## Domain Context
**OSBB (ОСББ)** stands for "Об'єднання співвласників багатоквартирного будинку" in Ukrainian, which translates to "Condominium Association" or "Homeowners Association" in English. This is a Ukrainian legal entity concept.

**Target Audience**:
- Condominium associations (OSBB)
- Real estate management companies
- Independent accountants who work with residential properties

**Business Context**: The service helps these organizations manage residential properties, track finances, and coordinate with residents.

## Important Constraints
- **Browser Support**: `> 0.5%, last 2 versions, not dead` (defined in package.json browserslist)
- **No Backend**: This is a static site with no server-side logic
- **No Framework**: Vanilla JavaScript approach without React, Vue, or similar frameworks
- **Asset Optimization**: All assets must be optimized for web delivery (images, fonts, SVGs)
- **Public URL**: Build uses relative paths (`--public-url ./`) for flexible deployment

## External Dependencies

### Build Time
- **Parcel**: Module bundler with built-in transformers
- **@parcel/packager-raw-url**: Handles raw URL assets
- **@parcel/transformer-webmanifest**: Processes web manifest files
- **svg-sprite**: Generates SVG sprite from individual icon files

### Runtime
- **normalize.css**: CSS normalization library
- **Leaflet.js**: Map library for contact page
- **Chart.js**: Charting library for dashboard visualizations

### Fonts
- **Inter Font Family**: Loaded locally from `/src/assets/fonts/`
  - Weights: Regular (400), Bold (700), ExtraBold (800), Black (900)
  - Styles: Normal and Italic

### Icons
- Custom SVG sprite system
- Icons are generated using `npm run generate-sprite` from individual SVG files
- Used throughout the site via the `addIcon()` helper function
