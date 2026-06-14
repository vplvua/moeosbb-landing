# Implementation Tasks

## 1. Design & Assets
- [ ] 1.1 Confirm final descriptive paragraph copy with user (two options on the table)
- [ ] 1.2 Receive resident-cabinet screenshot from user (recommended 750×1624 px PNG, no device chrome — frame is rendered in CSS)
- [ ] 1.3 Place screenshot at `src/assets/images/home/residents_cabinet.png`

## 2. HTML Structure
- [ ] 2.1 Add `<section class="residents-cabinet">` between `.accountants-benefits` and `.pricing-new` in `src/components/home/home.html`
- [ ] 2.2 Build two-column container `.residents-cabinet-content`
- [ ] 2.3 Left column `.residents-cabinet-phone` — CSS phone frame wrapper containing notch element + screenshot `<img>`
- [ ] 2.4 Right column `.residents-cabinet-text` with `.residents-cabinet-title` (h2), `.residents-cabinet-description` (p), and `.residents-cabinet-list` (three `.residents-cabinet-card`)
- [ ] 2.5 Each card: `.residents-cabinet-card-number` badge (text `01`/`02`/`03`) + `.residents-cabinet-card-body` (h3 + p)
- [ ] 2.6 Add animation classes: `.animate-left` on phone column, `.animate-right` on text column

## 3. CSS Styling
- [ ] 3.1 Add `.residents-cabinet` section styles: `--background-color` background, `var(--section-padding)` vertical padding
- [ ] 3.2 Style two-column flex layout (1fr 1.1fr at desktop, gap 56–64px, single-column stack at mobile)
- [ ] 3.3 Style CSS phone frame: `width: 320px; aspect-ratio: 9 / 19.5; border: 14px solid var(--neutral-07); border-radius: 54px; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.18)`
- [ ] 3.4 Style notch via `::before` pseudo-element: pill `120×28`, `var(--neutral-07)` background, `border-radius: 999px`, absolute-positioned at top-center inside frame
- [ ] 3.5 Style screenshot `<img>`: `width: 100%`, `height: 100%`, `object-fit: cover`
- [ ] 3.6 Style text column: heading uses existing h2 gradient pattern, description uses body-text token (`--neutral-06`, 18px, line-height 1.7)
- [ ] 3.7 Style benefit cards: white surface, `1px solid var(--neutral-03)` border, `border-radius: 15px`, padding `calc(var(--spacing-unit) * 5)` (20px), gap 16px between cards
- [ ] 3.8 Style numbered badge: 44×44, `border-radius: 12px`, `background: rgba(76, 61, 255, 0.08)`, `color: var(--primary-color)`, Inter Bold 14px, centered
- [ ] 3.9 Mobile layout (<768px): single column, phone above text, phone scaled down (max-width ~280px), reduced padding
- [ ] 3.10 Tablet layout (768–991px): begin two-column transition or keep stacked with larger phone — pick based on visual test
- [ ] 3.11 Desktop layout (≥992px): full two-column with brand `var(--section-padding)` (128px)

## 4. JavaScript
- [ ] 4.1 In `src/scripts/animations.js`, add `.residents-cabinet-card` to the staggered slide-up selector group (or reuse `.accountants-benefits-item` selector by sharing the class — decide during implementation)
- [ ] 4.2 Update CLAUDE.md "Animation triggers" table to include the new selector

## 5. Responsive & QA
- [ ] 5.1 Verify mobile (<576px) — phone scales, text stacks below, cards readable
- [ ] 5.2 Verify tablet (576–991px)
- [ ] 5.3 Verify desktop (≥992px) — phone left, text right, gap and padding match brand rhythm
- [ ] 5.4 Verify animations: phone slides from left, text slides from right, cards stagger
- [ ] 5.5 Verify position in page flow: after `.accountants-benefits`, before `.pricing-new`
- [ ] 5.6 Accessibility: alt text on screenshot describes "Кабінет мешканця у мобільному додатку Моє ОСББ", semantic h2/h3/p tags
- [ ] 5.7 Cross-browser sanity check (Safari, Chrome, Firefox — `aspect-ratio` and CSS nesting support)

## 6. OpenSpec Hygiene
- [ ] 6.1 Run `openspec validate add-residents-cabinet-section --strict`
- [ ] 6.2 On user approval and merge, archive change folder per OpenSpec workflow
