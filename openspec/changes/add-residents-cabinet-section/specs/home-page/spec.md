# Home Page Specification

## ADDED Requirements

### Requirement: Residents Cabinet Section
The home page SHALL display a dedicated section showcasing the resident mobile cabinet, positioned between the accountants benefits section and the pricing section.

#### Scenario: Section positioning
- **WHEN** a user scrolls through the home page
- **THEN** the residents cabinet section appears after `.accountants-benefits` and before `.pricing-new`

#### Scenario: Section layout on desktop
- **WHEN** the page is viewed on desktop (≥992px width)
- **THEN** the section displays in a two-column layout with the phone mockup on the left (~45% width) and text content on the right (~55% width)
- **AND** the gap between columns is between 56px and 80px

#### Scenario: Section layout on mobile
- **WHEN** the page is viewed on mobile (<768px width)
- **THEN** the section displays in a single column with the phone mockup above the text content
- **AND** both elements are horizontally centered

#### Scenario: Section background
- **WHEN** the section is rendered
- **THEN** its background is `var(--background-color)` (`#f3f7fa`)

### Requirement: Phone Frame Mockup
The section SHALL render a CSS-based iPhone-X-style frame containing the resident cabinet screenshot. The frame SHALL NOT be a baked-in PNG.

#### Scenario: Frame appearance
- **WHEN** the phone mockup is rendered
- **THEN** it has a `10px` solid border in `var(--neutral-07)` (the brand's signature bezel colour, slimmer than the hero monitor's 14px)
- **AND** outer border-radius is approximately `44px`
- **AND** the inner content (screenshot) clips to the rounded frame via `overflow: hidden`
- **AND** a soft drop shadow `0 24px 60px rgba(0,0,0,0.18)` is applied to the frame

#### Scenario: Frame aspect ratio
- **WHEN** the phone mockup is rendered
- **THEN** the inner aspect ratio is approximately `9 / 19.5` (modern iPhone proportions)

#### Scenario: Status bar and notch
- **WHEN** the phone mockup is rendered
- **THEN** the top of the inner frame area contains a status-bar strip approximately 38px tall
- **AND** the status-bar background colour matches the cabinet app's `--q-primary` header colour (`#3C4DA0`). Note: the saved PNG's raw pixel values are `#354592` because macOS captures screenshots in Display P3; once the browser converts the embedded profile back to sRGB for rendering, the displayed colour is ~`#3C4DA0`, which is the value to use for visual continuity
- **AND** a notch/pill element appears centered inside the status bar, rendered via a `::before` pseudo-element
- **AND** the notch is approximately `110px × 24px` with `border-radius: 999px` and `var(--neutral-07)` background
- **AND** the screenshot fills the remaining frame interior below the status bar

#### Scenario: Screenshot inside frame
- **WHEN** the resident cabinet screenshot is loaded
- **THEN** the image fills the frame interior with `object-fit: cover`
- **AND** the source image is at least 750×1624 pixels for retina sharpness
- **AND** alt text in Ukrainian describes the screenshot meaningfully

### Requirement: Section Content Structure
The residents cabinet section SHALL contain a heading, a descriptive paragraph, and three numbered benefit cards.

#### Scenario: Section heading
- **WHEN** the section is rendered
- **THEN** the h2 heading reads "Персональний кабінет завжди під рукою"
- **AND** the heading uses the same gradient text fill as other h2 elements on the page

#### Scenario: Descriptive paragraph
- **WHEN** the section is rendered
- **THEN** a single paragraph appears below the heading reading "Мешканці контролюють свій особовий рахунок самі, без дзвінків бухгалтеру і паперових квитанцій."
- **AND** it uses body-text styling (`var(--neutral-06)`, 18px, line-height 1.7, letter-spacing -0.3px)

#### Scenario: Three numbered benefit cards
- **WHEN** the section is rendered
- **THEN** three cards appear in a vertical stack with 16px gap
- **AND** each card contains a numbered badge (`01`, `02`, `03`) plus an h3 title and a one-sentence description
- **AND** the three benefits in order are:
  - 01 — "Доступні 24/7"
  - 02 — "Переглянути свої нарахування та баланс"
  - 03 — "Оплатити онлайн"

#### Scenario: Card visual style
- **WHEN** a benefit card is rendered
- **THEN** the card surface is `var(--neutral-01)` (white)
- **AND** the card has a `1px solid var(--neutral-03)` border
- **AND** the card has `border-radius: 15px`
- **AND** the card has padding of `calc(var(--spacing-unit) * 5)` (20px) or comparable
- **AND** the card has no box-shadow at rest

#### Scenario: Numbered badge style
- **WHEN** a numbered badge is rendered
- **THEN** the badge is a 44×44 px rounded square with `border-radius: 12px`
- **AND** the badge background is a low-opacity tint of the primary colour (`rgba(76, 61, 255, 0.08)`)
- **AND** the badge text colour is `var(--primary-color)` (`#4C3DFF`)
- **AND** the number is set in Inter Bold at 14–16px

### Requirement: Animation and Interaction
The section SHALL include scroll-based entrance animations consistent with other sections on the page.

#### Scenario: Initial state
- **WHEN** the page loads
- **THEN** the phone column has class `.animate-left` and the text column has class `.animate-right`
- **AND** the three cards are in their pre-reveal state with reduced opacity and translation

#### Scenario: Scroll reveal
- **WHEN** the user scrolls the section into view
- **THEN** the phone column slides in from the left
- **AND** the text column slides in from the right
- **AND** the three benefit cards reveal with staggered timing (0.2s × index delay), reusing the existing slide-up-benefits animation

#### Scenario: Easing consistency
- **WHEN** any animation in this section runs
- **THEN** it uses `cubic-bezier(0.34, 0.15, 0.3, 0.95)` easing matching the rest of the site

### Requirement: Responsive Design
The section SHALL adapt across the project's breakpoint scale (576px / 768px / 992px / 1200px).

#### Scenario: Mobile layout (<768px)
- **WHEN** viewed on mobile
- **THEN** content stacks in a single column
- **AND** the phone mockup is centered with a maximum width near 280px
- **AND** vertical padding is reduced from the desktop value

#### Scenario: Desktop layout (≥992px)
- **WHEN** viewed on desktop
- **THEN** content is displayed in a two-column flex layout
- **AND** section padding matches `var(--section-padding)`

### Requirement: Design System Consistency
The section SHALL follow the established brand and design system conventions.

#### Scenario: Typography consistency
- **WHEN** the section text is rendered
- **THEN** the h2 uses the existing gradient h2 styles (gradient fill, responsive size 36px → 56px)
- **AND** h3 inside cards uses `var(--neutral-07)` flat colour

#### Scenario: Spacing consistency
- **WHEN** the section is rendered
- **THEN** spacing values are multiples of `var(--spacing-unit)` (4px)
- **AND** section padding matches `var(--section-padding)` (60px → 80px → 128px)

#### Scenario: Color consistency
- **WHEN** the section is styled
- **THEN** all colours come from CSS custom properties or the documented primary tint
- **AND** no hard-coded hex values are introduced beyond the documented `rgba(76, 61, 255, 0.08)` badge tint

#### Scenario: BEM-like naming convention
- **WHEN** the section markup is implemented
- **THEN** class names follow the project's kebab-case BEM-like pattern:
  - `.residents-cabinet` (block)
  - `.residents-cabinet-content`, `.residents-cabinet-phone`, `.residents-cabinet-text` (elements)
  - `.residents-cabinet-list`, `.residents-cabinet-card`, `.residents-cabinet-card-number`, `.residents-cabinet-card-body` (nested elements)

### Requirement: Accessibility
The section SHALL meet baseline accessibility standards.

#### Scenario: Semantic markup
- **WHEN** the section is rendered
- **THEN** it uses `<section>`, `<h2>`, `<h3>`, `<p>`, and a list element for the cards
- **AND** the screenshot `<img>` has descriptive Ukrainian alt text

#### Scenario: No decorative numbers in the accessible name
- **WHEN** assistive technology reads the cards
- **THEN** the numbered badges do not introduce noise that obscures the benefit title (e.g. badge text remains visible but the title remains the primary heading)
