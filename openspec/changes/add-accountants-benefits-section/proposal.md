# Change: Add Accountants Benefits Section

## Why
The landing page currently doesn't have a dedicated section highlighting benefits specifically for accountants who use the Moe OSBB service. Adding this section will better target independent accountants and showcase features most relevant to their workflow, positioned strategically between social proof (numbers section) and pricing.

## What Changes
- Add new section "Для тих хто веде облік" (For those who keep records) between the numbers section and pricing section
- Two-column layout: text content on the left, accounting software screenshot on the right
- Left column content:
  - Section heading: "Для тих хто веде облік"
  - Short explanatory text below heading
  - Three benefit items with check-circle icons (same icons used in features-benefits section)
- Right column: Screenshot/image of the accounting software interface
- Light background color (matching `--background-color`)

## Impact
- Affected specs: `home-page` (new capability)
- Affected code:
  - `src/components/home/home.html` - Add new section markup
  - `src/components/home/home.css` - Add styles for accountants-benefits section
  - `src/assets/images/home/` - Add new accounting software screenshot
- Design consistency: Uses existing design system (check-circle icons, typography, spacing, colors)

