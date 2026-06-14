# Change: Add Residents Cabinet Section

## Why
The marketing site currently sells the service to OSBB boards, management companies, and accountants — but says little about the resident-facing mobile cabinet, even though "Кабінети мешканців" appears in every pricing tier as an included feature. Adding a dedicated section between "Облік без головного болю" (accountants-benefits) and the pricing block surfaces this benefit at the right moment in the page flow: after the operator-facing pitch, right before pricing where buyers evaluate what they get for their money.

The visual treatment is a deliberate departure from the rest of the page — a phone-frame mockup paired with numbered benefit cards — to signal "this is the part residents actually touch", and to give the page a different rhythm before pricing.

## What Changes
- Add new section `.residents-cabinet` between `.accountants-benefits` and `.pricing-new`
- Two-column layout on desktop: phone mockup on the **left** (1fr), text content on the **right** (1.1fr)
- Phone mockup is a **CSS-rendered iPhone-X-style frame** (not a PNG bezel) so the resident-cabinet screenshot can be swapped without graphic editing. Frame uses the brand's signature dark bezel colour (`--neutral-07: #0C1523`) at 14px thickness — same visual language as the hero "monitor" frame
- Text column contains:
  - h2 heading: "Персональний кабінет завжди під рукою" (gradient text, matching other h2s)
  - Descriptive paragraph: "Мешканці контролюють свій особовий рахунок самі, без дзвінків бухгалтеру і паперових квитанцій."
  - Three numbered benefit cards stacked vertically:
    - **01 · Доступні 24/7** — Кабінет працює без вихідних і свят, доступний з будь-якого пристрою.
    - **02 · Переглянути свої нарахування та баланс** — Уся історія нарахувань і платежів — на одному екрані.
    - **03 · Оплатити онлайн** — Швидка оплата квитанції в кілька кліків, без черг.
- Each card: white surface (`--neutral-01`), `1px solid var(--neutral-03)` border, `border-radius: 15px`, padding ~20px, no shadow at rest. Numbered badge `01/02/03` is a 44×44 rounded square (`12px` radius) with `rgba(76, 61, 255, 0.08)` background and `var(--primary-color)` text in Inter Bold
- No CTA button in the section
- Section background: `var(--background-color)` (`#f3f7fa`)
- Animations: `.animate-left` on phone column, `.animate-right` on text column, staggered `.slide-up-benefits` on the three cards (consistent with `.accountants-benefits-item` pattern)
- New resident-cabinet screenshot lives in `src/assets/images/home/residents_cabinet.png` (provided by user, recommended source size 750×1624 px for 2× retina)

## Impact
- Affected specs: `home-page` (extend with new requirement set)
- Affected code:
  - `src/components/home/home.html` — add `.residents-cabinet` section markup between `.accountants-benefits` and `.pricing-new`
  - `src/components/home/home.css` — add styles for the section, phone frame, numbered cards, and responsive breakpoints
  - `src/scripts/animations.js` — add `.residents-cabinet-card` to the staggered slide-up benefits selector list (or reuse existing `.accountants-benefits-item` pattern with shared class)
  - `src/assets/images/home/residents_cabinet.png` — new screenshot asset (user-provided)
- Design consistency:
  - Reuses brand 14px dark bezel pattern from hero monitor frame
  - Reuses existing `--background-color` page tint pattern (alternates with white sections above/below)
  - Reuses Inter Bold weight, gradient h2 fill, brand spacing scale
  - Introduces **one new visual pattern**: the numbered benefit card. This is intentional — the section is meant to feel different from the check-circle benefit lists used elsewhere on the page
- No new dependencies, no new icons in the sprite, no JavaScript beyond animation triggers
