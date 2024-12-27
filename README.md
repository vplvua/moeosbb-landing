# Moe OSBB Landing Page

## Description

Landing page for the online service Moe OSBB.
Moe OSBB is a service for condominium associations, real estate management companies, and independent accountants.

## Project Structure

```bash
src/
  ├── assets/
  │   ├── images/
  │   ├── fonts/
  │   └── svg/
  │       └── sprite.svg
  ├── components/
  │   ├── header/
  │   │   ├── header.html
  │   │   └── header.js
  │   └── footer/
  │       ├── footer.html
  │       └── footer.js
  ├── styles/
  │   ├── typography.css
  │   ├── font.css
  │   ├── main.css
  │   └── variables.css
  ├── scripts/
  │   ├── main.js
  │   ├── sprite.js
  │   └── generate-sprite.js
  ├── index.html
  ├── about.html
  ├── contact.html
  └── dashboard.html
```

## Setup

1. Clone the repository

```bash
git clone [repository-url]
cd moeosbb-landing
```

2. Install dependancy

```
npm install
```

3. Start the project for development:

```
npm run dev
```

4. Build the project

```
npm run build
```

5. Open [http://localhost:1234](http://localhost:1234) in your browser

## Scripts

`npm run dev` - run the project in development mode

`npm run build` - build for production

`npm run clean` - cleaning up directories dist and .parcel-cache

`npm run generate-sprite` - generate SVG sprite from individual SVG files

## Development

HTML5 for markup

CSS3 for styling

JavaScript (ES6+) for interactivity

Leaflet.js for maps

Chart.js for dashboard

Normalize.css for CSS resets

Parcel for buld

Component-based approach to code reuse

### SVG Sprites

The project uses SVG sprites for efficient icon management. SVG files are combined into a single sprite file.

#### Adding new icons:

1. Place your SVG files in `svg/`
2. Run `npm run generate-sprite`
3. Use icons in your code with the `addIcon` helper:

```javascript
import { addIcon } from "../scripts/sprite";

const icon = addIcon("icon-name", "icon-class");
```

## Author

Vasyl Pashko
