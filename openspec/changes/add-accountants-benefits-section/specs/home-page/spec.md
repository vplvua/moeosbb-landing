# Home Page Specification

## ADDED Requirements

### Requirement: Accountants Benefits Section
The home page SHALL display a dedicated section highlighting benefits for accountants, positioned between the numbers section and pricing section.

#### Scenario: Section positioning
- **WHEN** a user scrolls through the home page
- **THEN** the accountants benefits section appears after the numbers section and before the pricing section

#### Scenario: Section layout on desktop
- **WHEN** the page is viewed on desktop (≥992px width)
- **THEN** the section displays in a two-column layout with text content on the left (50% width) and accounting software image on the right (50% width)

#### Scenario: Section layout on mobile
- **WHEN** the page is viewed on mobile (<768px width)
- **THEN** the section displays in a single-column layout with text content stacked above the image

#### Scenario: Section background
- **WHEN** the section is rendered
- **THEN** it has a light background color matching the design system (`--background-color: #f3f7fa`)

### Requirement: Section Content Structure
The accountants benefits section SHALL contain a heading, descriptive text, and three benefit items with icons.

#### Scenario: Section heading display
- **WHEN** the section is rendered
- **THEN** it displays the heading "Для тих хто веде облік" styled as an h2 element with gradient text

#### Scenario: Descriptive text display
- **WHEN** the section is rendered
- **THEN** it displays explanatory text below the heading in paragraph style

#### Scenario: Three benefits display
- **WHEN** the section is rendered
- **THEN** it displays three distinct benefit items, each containing:
  - A check-circle icon (from existing SVG sprite)
  - A benefit title
  - A brief benefit description

#### Scenario: Benefits icon consistency
- **WHEN** benefit items are rendered
- **THEN** they use the same check-circle icon (`#check-circle` from sprite.svg) as used in the features-benefits section
- **AND** icons are styled with the secondary color (`--secondary-color: #2ad590`)

### Requirement: Accounting Software Image
The section SHALL display a screenshot of the accounting software interface on the right side (desktop) or below content (mobile).

#### Scenario: Image display on desktop
- **WHEN** viewed on desktop (≥992px)
- **THEN** the accounting software image appears on the right side of the section
- **AND** the image has rounded corners (border-radius: 10px)
- **AND** the image has a subtle shadow (box-shadow: rgba(0, 0, 0, 0.08) 0px 3px 50px 0px)

#### Scenario: Image display on mobile
- **WHEN** viewed on mobile (<768px)
- **THEN** the accounting software image appears below the text content
- **AND** the image is centered and responsive to screen width

#### Scenario: Image optimization
- **WHEN** the page loads
- **THEN** the accounting software image is optimized for web delivery
- **AND** has appropriate alt text for accessibility

### Requirement: Responsive Design
The accountants benefits section SHALL adapt its layout based on screen size following the mobile-first design pattern.

#### Scenario: Mobile layout (< 768px)
- **WHEN** viewed on mobile devices (<768px)
- **THEN** content is displayed in a single column
- **AND** text content appears above the image
- **AND** both elements are centered
- **AND** padding is reduced to `calc(var(--spacing-unit) * 2)` or mobile-appropriate value

#### Scenario: Tablet layout (768px - 991px)
- **WHEN** viewed on tablet devices (768px - 991px)
- **THEN** the layout begins transitioning to two columns
- **AND** spacing increases compared to mobile

#### Scenario: Desktop layout (≥ 992px)
- **WHEN** viewed on desktop (≥992px)
- **THEN** content is displayed in a two-column flexbox layout
- **AND** text content occupies approximately 50% width on the left
- **AND** image occupies approximately 50% width on the right
- **AND** section padding matches other sections (`var(--section-padding)`)

### Requirement: Animation and Interaction
The section SHALL include scroll-based entrance animations consistent with other sections on the page.

#### Scenario: Initial state
- **WHEN** the page loads
- **THEN** the section content has reduced opacity and is slightly offset
- **AND** animation utility classes are applied (e.g., `.animate-left`, `.animate-right`, or `.animate-fade`)

#### Scenario: Scroll reveal animation
- **WHEN** the user scrolls the section into view
- **THEN** content animates into position with appropriate easing (`cubic-bezier(0.34, 0.15, 0.3, 0.95)`)
- **AND** left content slides in from the left
- **AND** right image slides in from the right
- **AND** animation duration is consistent with other sections (0.6s - 0.8s)

#### Scenario: Staggered benefit items
- **WHEN** benefit items animate into view
- **THEN** they may have staggered timing (e.g., 0.1s - 0.2s delay between items)
- **AND** each uses slide-up or fade-in animation

### Requirement: Accessibility
The accountants benefits section SHALL meet basic accessibility standards.

#### Scenario: Semantic HTML
- **WHEN** the section is rendered
- **THEN** it uses semantic HTML5 elements (`<section>`, `<h2>`, `<p>`, `<ul>`, etc.)

#### Scenario: Image accessibility
- **WHEN** the accounting software image is displayed
- **THEN** it includes descriptive alt text in Ukrainian
- **AND** alt text describes the purpose/content of the screenshot

#### Scenario: Keyboard navigation
- **WHEN** a user navigates with keyboard
- **THEN** any interactive elements (if present) are keyboard accessible
- **AND** focus states are visible

### Requirement: Design System Consistency
The section SHALL follow the established design system conventions.

#### Scenario: Typography consistency
- **WHEN** text elements are rendered
- **THEN** the heading uses the same h2 styles as other sections (gradient text, font-size: 36px mobile / 56px desktop)
- **AND** body text uses consistent paragraph styles (font-size: 18px, line-height: 1.7, letter-spacing: -0.3px)

#### Scenario: Spacing consistency
- **WHEN** the section is rendered
- **THEN** it uses spacing multipliers based on `var(--spacing-unit)` (4px base)
- **AND** section padding matches `var(--section-padding)` pattern (60px → 80px → 128px)
- **AND** internal gaps between elements use the established gap pattern

#### Scenario: Color consistency
- **WHEN** the section is styled
- **THEN** colors are applied from CSS custom properties
- **AND** background color is `var(--background-color)`
- **AND** icon color is `var(--secondary-color)`
- **AND** text colors follow neutral scale (--neutral-06, --neutral-07)

#### Scenario: Component pattern consistency
- **WHEN** the section structure is implemented
- **THEN** it follows BEM-like naming convention:
  - `.accountants-benefits` (block)
  - `.accountants-benefits-content` (element)
  - `.accountants-benefits-text` (element)
  - `.accountants-benefits-image` (element)
  - `.accountants-benefits-item` (element for benefit items)

