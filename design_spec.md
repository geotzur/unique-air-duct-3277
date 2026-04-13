# Design Spec — Unique Air Duct

## Creative Direction

Unique Air Duct evokes the feeling of walking into a pristine diagnostic lab — everything is precise, ordered, and reassuringly clean. The visual metaphor is a high-tech air quality monitoring station: crisp light panels, sharp magenta readout lines, warm bronze instrumentation dials. In the first three seconds a visitor feels immediate confidence — this isn't a generic van-and-logo trade company but a modern California professional service that takes indoor air quality as seriously as a hospital takes sterilization. The dominant color is a bold, vivid magenta drawn directly from the brand logo, used sparingly against a luminous lavender-white background — clinical, airy, alive. The rust-red secondary grounds the palette with warmth; the bronze accent adds precision-instrument credibility. This site stands apart from every generic HVAC trade site by treating clean air as a luxury worth caring deeply about.

---

## DO NOT Repeat (from history)

```
DO NOT USE:
- Colors: #e87f24 (orange), #66b0d2 (pool blue), #6d386d (purple) — ClingPool v1
          #0c0e13 (near-black), #090b0f (nav bg), #FAFAF8 (warm off-white) — ClingPool v2
- Fonts: Space Grotesk, DM Sans — ClingPool v1
         Barlow Condensed, Outfit — ClingPool v2
- Typography style: condensed all-caps heavy headlines, -3px tracking — ClingPool v2
- Hero: staggered 3-line headline with image triptych — ClingPool v1
        dark split-panel left solid color / right full-bleed photo — ClingPool v2
- Nav: dark-edge always-solid bar — ClingPool v2; transparent-sticky — general; floating-pill — general
       drawer-right mobile menu — ClingPool v2
- Color mood: warm-light — ClingPool v1; bold-dark deep near-black — ClingPool v2
- Tone: warm-editorial — ClingPool v1; bold-dark — ClingPool v2
- Background sequence: light→dark→light — ClingPool v1; dark→dark→light→dark — ClingPool v2
- Section patterns:
    Services: uniform-card-grid — ClingPool v1; alternating-rows — ClingPool v2
    Testimonials: carousel — ClingPool v1; stacked-quotes — ClingPool v2
    CTA: centered-minimal — ClingPool v1; full-bleed-image — ClingPool v2
- Signature elements: 4px×40px bar above every h2 — ClingPool v2
                      SVG sine-wave divider between sections — ClingPool v2
                      radial pulse box-shadow on CTA buttons — ClingPool v2
                      giant city name watermark rotated 90° — ClingPool v2
- Animation: stagger-fade-up — ClingPool v1; spring counters — ClingPool v2
- Interaction: card lift 4px on hover — ClingPool v1; row-level orange left-border — ClingPool v2
- Text density: minimal — both builds
```

---

## Color Palette — Magenta-Forge

**Logo-anchored: yes**

- **Primary**: #c011d2 — vivid magenta from logo; dominant brand energy, used for key interactive elements and highlighted text
- **Primary Light**: #d84ee0 — brightened magenta for hover states, gradient end-points, and tinted surfaces
- **Primary Dark**: #8a0c96 — deep magenta for dark section backgrounds, providing richness without reusing near-black
- **Secondary**: #b84032 — logo rust-red; warm counterpoint used for secondary CTAs, warning-adjacent UI, and contrast accents
- **Accent**: #c18c5b — warm bronze/gold from logo; used for trust elements, hairline rules, stat numbers, and precision-instrument UI details
- **Background**: #f5f0ff — luminous lavender-white; evokes a freshly cleaned space, light and clean without being cold neutral white
- **Surface**: #ffffff — pure white for cards, panels, and containers; maximum clarity
- **Surface Dark**: #1a0a1e — deep plum-black (distinct from #0c0e13); used for dark sections, nav at scroll, footer
- **Text Primary**: #150a18 — near-black with purple undertone; feels native to the magenta palette
- **Text Secondary**: #6b5a72 — muted lavender-gray; body copy and captions
- **Text Light**: #FFFFFF — text on dark backgrounds
- **Border**: #e8d5f0 — soft lavender border; subtle, matches the background tone

---

## Typography

- **Display**: Syne — weights 400, 600, 700, 800
- **Body**: Plus Jakarta Sans — weights 300, 400, 500, 600
- **Google Fonts URL**: `https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap`
- **Headings**: font-extrabold (Syne 800), tracking-tight (-0.02em), leading-none (0.95 line-height for large display)
- **Section labels** (small text above h2): uppercase YES, tracking-widest (0.15em), color accent (#c18c5b), Syne 400, 11px; preceded by a 40px hairline rule in #c18c5b at 60% opacity
- **Labels/buttons**: uppercase NO — sentence case for a modern, approachable feel

---

## Hero — Thermal Scan Hero

The hero is a full-bleed light panel (#f5f0ff) with a large, abstract circular ring motif in the right 45% of the viewport — a stylized duct cross-section rendered as two concentric SVG rings in primary magenta (#c011d2) at 12% opacity, 520px diameter, partially clipped by the viewport edge. A subtle radial gradient halo (primary magenta at 5% opacity) emanates from the top-right quadrant, adding depth without darkening. The main content block sits left-aligned, vertically centered at viewport center-minus-40px, occupying the left 52% of the viewport. Above the headline: a 40px bronze hairline (#c18c5b, 1px, 60% opacity) followed by the section label "California's Air Quality Specialists" in Syne 400 uppercase, 11px, bronze (#c18c5b), letter-spacing 0.15em. The headline is 2 lines, Syne 800, 90px desktop, line-height 0.93, text-primary (#150a18) — first line is the company name or primary claim, second line is key descriptor with the word "CLEAN" rendered in primary magenta (#c011d2). Below: subheadline in Plus Jakarta Sans 400, 18px, text-secondary (#6b5a72), max-width 460px. CTA row: two buttons side by side — filled pill (bg-primary #c011d2, 56px tall, px-8, text-white, rounded-full, hover darkens to #8a0c96 in 200ms) + ghost pill (2px border #c011d2, transparent, text-primary, same sizing, hover fills magenta). Below both CTAs: a horizontal trust strip of 3 items — shield icon + "Licensed & Insured" | clock icon + "Same-Day Available" | star icon + "5-Star Rated" — in Plus Jakarta Sans 500 14px text-secondary, separated by thin vertical dividers in border color. Inside the circular motif on the right, a circular-clipped photograph of clean air ducts appears as a 280px circle sitting at the center of the outer ring.

- **Background**: #f5f0ff with radial-gradient(ellipse at 80% 20%, rgba(192,17,210,0.05) 0%, transparent 60%); two concentric SVG rings (magenta 12% opacity) positioned right-center
- **Headline**: Syne 800, 90px (clamp: 52px → 90px), line-height 0.93, #150a18 with "CLEAN" word in #c011d2, letter-spacing -0.02em
- **CTA**: rounded-full pills, 56px height; primary fill (#c011d2 → #8a0c96 hover) + ghost (2px #c011d2 border, hover fills)
- **Extras**: 3-item trust strip below CTAs; decorative concentric-ring SVG right; circular photo masked inside rings; bronze hairline + uppercase label above headline
- **Mobile**: Circular ring motif moves to top of section at 25% opacity behind headline; headline reduces to 52px; headline fills full width; CTAs stack vertically full-width; trust strip wraps to 2×2 grid; hero min-height 100svh

---

## Navigation — Underline-Shift Bar

A full-width, always-white (#ffffff) bar, 72px tall on desktop. Layout: logo left (max-height 44px, color logo), navigation links centered in the bar using a sliding magenta underline (a 2px #c011d2 line that animates its left position and width between active nav items using CSS transitions — 200ms ease-out — rather than appearing/disappearing per link), phone number inline + filled pill CTA button on the right ("Get Free Quote", bg #c011d2, text-white, rounded-full, 40px tall, px-6). On scroll past 80px: box-shadow appears (0 2px 20px rgba(21,10,24,0.08)), background shifts to rgba(255,255,255,0.96) with backdrop-filter blur(8px). Mobile breakpoint (below 768px): hamburger icon right; clicking triggers a full-height panel that slides down from the top of the viewport (not a drawer from the side) with nav links stacked, 48px row height, plus phone and CTA at bottom of panel; overlay darkens page behind.

- **Desktop**: white bg, 72px, 3-zone layout (logo | sliding-underline-links | phone+CTA)
- **Scroll behavior**: box-shadow + blur + slight transparency at 80px scroll offset, 300ms transition
- **Mobile**: slide-down full-screen panel from top (backdrop rgba(21,10,24,0.6)); links stacked 48px rows; close button top-right

---

## Accent / Signature Elements

1. **Duct Ring Marks**: Decorative concentric ring SVGs (two circles, stroke-only, no fill) appear as background watermarks in 4 sections (Hero, Services, FAQ, CTA) — always positioned at a corner, always at 8–15% opacity in primary magenta. Each instance is a different size (hero: 520px, services: 340px, FAQ: 260px, CTA: 480px). They signal the business identity (duct cross-section viewed head-on) without being literal icons.

2. **Bronze Hairline + Label System**: Every section heading is preceded by a 40px horizontal hairline (1px, #c18c5b at 60% opacity) + small uppercase label text in bronze (#c18c5b, Syne 400, 11px, 0.15em tracking). This system replaces bars/stripes/ember-strikes and creates a precision-instrument feeling across the site — never a thick bar, always a fine ruled line.

3. **Clip-Path Reveal on Scroll**: Every section's headline block (hairline + label + h2) enters via a clip-path wipe animation — content is clipped to a rect(0 0% 100% 100%) that expands to rect(0 100% 100% 100%) over 600ms ease-out as the section enters the viewport. This creates a scanner/readout reveal effect (like content printing onto the page) rather than the fade-up or spring-counter patterns from history.

---

## Section Specifications

### 1. Hero
See **Hero — Thermal Scan Hero** above.

- **Component pattern**: Thermal Scan Hero — light background with circular ring motif right, left-aligned content, circular photo mask inside rings. Chosen for air duct business because the circular duct cross-section motif directly references the product while feeling architectural and premium.
- **Background**: #f5f0ff + radial gradient halo + SVG ring overlays at 12% opacity
- **Layout**: 2-column (52% content / 48% visual), 1440px max-width, hero height min 100vh
- **Heading**: Syne 800, 90px, #150a18 with key word in #c011d2
- **Interaction model**: Hover on filled CTA — bg transitions from #c011d2 → #8a0c96 in 200ms; ghost CTA hover — fills with #c011d2, text turns white in 200ms; trust strip icons scale 1.1 on hover 150ms
- **Animation model**: Page load — headline clip-path wipes left-to-right 600ms ease-out (delay 100ms); subheadline fades in 400ms (delay 400ms); CTA row translates up 12px + fades in (delay 600ms); trust strip fades in (delay 800ms); ring SVG scales from 0.9 to 1.0 with ease-out 800ms on load

---

### 2. StatsBar

- **Component pattern**: Precision Counter Strip — 4 metrics in a single horizontal row divided by thin vertical magenta separators. Chosen because a stat strip after the hero rapidly validates the business's experience and scale before the visitor reads further.
- **Background**: #1a0a1e (deep plum-black)
- **Layout**: 4 equal columns, 1280px max-width, py-16; each cell centered; vertical 1px separator in #c011d2 at 30% opacity between columns
- **Heading**: stat number in Syne 800, 56px, #c18c5b (bronze); label below in Plus Jakarta Sans 400, 14px, #FFFFFF at 60% opacity; short descriptor in 11px uppercase #c18c5b tracking-widest
- **One item anatomy**: number (bronze, 56px) centered; thin 1px bronze hairline 24px below number; label text below hairline; no icon, no card border
- **Interaction model**: No hover change (pure display section)
- **Animation model**: Scroll-triggered count-up — numbers animate from 0 to final value over 1800ms with ease-out cubic-bezier (NOT spring) when the section enters viewport; entire bar fades in over 400ms simultaneously

---

### 3. Services — Hover-Reveal Grid

- **Component pattern**: Hover-Reveal Grid — service cards show only a title and index number by default (dark card); hovering triggers a clip-path wipe from bottom that reveals the service image and short description. Chosen because it creates discovery and engagement — visitors must explore the cards — which fits an air duct company wanting to communicate multiple service types without overwhelming.
- **Background**: #ffffff
- **Layout**: 3-column grid on desktop (≥1024px), 2-column on tablet, 1-column on mobile; gap 3px (tight gap creates a grid-panel feel); max-width 1280px; section py-24
- **Heading**: left-aligned above grid; bronze hairline + label ("What We Do", uppercase #c18c5b); h2 in Syne 800, 56px, #150a18
- **One item anatomy**: Default state — card bg #1a0a1e, min-height 280px; service index "01" in Syne 700 13px #c011d2 top-left corner with 20px padding; service title centered (vertical + horizontal) in Syne 700 22px #FFFFFF; thin 1px bottom border in #c011d2 at 20% opacity. Revealed state — top 60% of card filled with landscape 16:9 image (object-fit cover); bottom 40% bg #1a0a1e, title remains Syne 700 18px white left-aligned at 16px padding, description appears below title in Plus Jakarta Sans 400 13px #FFFFFF at 75% opacity, 2 lines max.
- **Interaction model**: Hover — clip-path on image layer transitions from inset(100% 0 0 0) to inset(0 0 0 0) over 380ms cubic-bezier(0.4, 0, 0.2, 1); card bottom border brightens to full #c011d2 opacity; no lift, no shadow change
- **Animation model**: Scroll-triggered — when section enters viewport, cards fade in column by column (left → right), each column delayed 120ms, cards within each column staggered 80ms. Reveal via opacity 0→1 + scale 0.96→1.0

---

### 4. WhyUs — Comparison Columns

- **Component pattern**: Comparison Columns — two labeled columns side by side: "Other Companies" (left) vs "Unique Air Duct" (right), with 6 comparison rows. Each row shows an X (left) and a checkmark (right). Chosen because it directly addresses objection handling for a service business and creates immediate competitive confidence.
- **Background**: #8a0c96 (primary dark — deep magenta; creates the dark section required in upper half, distinct from #1a0a1e)
- **Layout**: 1100px max-width centered; section py-24; left column header "Other Companies" Syne 600 18px white/50%; right column header "Unique Air Duct" Syne 700 20px white; right column has a 1px top/bottom border in #c18c5b (bronze) framing it as "featured"; rows separated by 1px #c011d2 at 20% opacity
- **Heading**: bronze hairline + label ("Why Choose Us"); h2 Syne 800 52px centered #FFFFFF above the two columns
- **One item anatomy**: Each row 64px tall, flex-row; left cell — X icon in #b84032 (secondary/rust) 20px + label text Plus Jakarta Sans 400 16px white/60%; right cell — checkmark icon in #c18c5b (bronze) 20px + label text Plus Jakarta Sans 500 16px white/95%; right cell has slight bg-white/5 background tinting
- **Interaction model**: Row hover — right cell bg shifts to rgba(255,255,255,0.10) in 150ms; right-cell text brightens to full white; left-cell text dims further to 40% opacity
- **Animation model**: Scroll-triggered — column headers fade in first (400ms), then rows animate in from left (left column) and right (right column) simultaneously, staggered 60ms per row, translateX(-20px)→0 on left side and translateX(20px)→0 on right side

---

### 5. BeforeAfter — Drag Slider

- **Component pattern**: Drag Slider — a single large image pair with a vertical drag handle. Left half shows "before" (dusty, clogged duct); right half shows "after" (clean, bright duct). Appropriate because air duct cleaning produces a clear, visible transformation that photographs well and builds trust instantly.
- **Background**: #f5f0ff
- **Layout**: max-width 900px centered; py-24; slider height 540px desktop / 380px mobile; caption row below slider in 2 columns
- **Heading**: bronze hairline + label ("The Difference We Make"); h2 Syne 800 52px text-primary (#150a18)
- **One item anatomy**: Slider container — border-radius 0 (sharp, clinical); drag handle — 48px circle bg #c011d2, shadow (0 0 0 3px #c18c5b), center icon is a double-arrow (←→) in white 16px Syne; "BEFORE" label — Syne 700 13px uppercase white, bg rgba(21,10,24,0.6) pill-shape top-left; "AFTER" label — same treatment top-right; images use object-fit cover, no filter; caption row — left: "Before: Accumulated dust, allergens, and debris" (Plus Jakarta Sans 400 14px text-secondary); right: "After: Sanitized, clear airflow paths" (Plus Jakarta Sans 500 14px #c011d2)
- **Interaction model**: Drag handle — cursor:grab while idle, cursor:grabbing while dragging; handle scales 1.1 on hover 150ms; at 0% and 100% drag limit, handle pulses once (single scale 1.15→1.0 animation, 200ms) to indicate boundary
- **Animation model**: Scroll-triggered — section heading clip-path wipes 600ms; slider image pair fades in 500ms; slider initializes at 50% position and handle bobs once (translateX: 0 → 24px → -24px → 0 over 1200ms ease-in-out) on enter to hint at interactivity

---

### 6. ProcessSteps — Tab Switcher

- **Component pattern**: Tab Switcher — 4 numbered step tabs displayed as a horizontal tab row at the top; clicking (or auto-advancing every 4s) highlights the step in magenta and swaps the content in a central panel below. Chosen because it keeps the section compact, rewards curiosity, and feels like a modern app UI rather than a decorative numbered timeline.
- **Background**: #ffffff
- **Layout**: 1100px max-width; py-24; tab row 60px tall with 4 equal tab buttons; content panel below min-height 380px; desktop content panel is 2-col (40% icon+visual / 60% text); mobile: tabs wrap to 2×2 grid, content stacks vertically
- **Heading**: bronze hairline + label ("How It Works"); h2 Syne 800 52px text-primary left-aligned above tabs
- **One item anatomy**: Tab — Syne 700 14px; inactive: bg transparent, border-bottom 2px #e8d5f0, text-secondary, step number left; active: bg #c011d2, text-white, border-radius 4px 4px 0 0, step number + label both white. Content panel — bg #f5f0ff; left: large step icon/illustration (SVG or image, 180×180px); right: step title Syne 700 28px text-primary, description Plus Jakarta Sans 400 16px text-secondary 4 lines max, a small "Learn More" text-link in magenta
- **Interaction model**: Tab click — active tab transitions bg #f5f0ff→#c011d2 in 150ms; content panel cross-fades (opacity 1→0→1) in 250ms ease-out; auto-advance pauses on hover of the entire section
- **Animation model**: Scroll-triggered — tab row slides up 16px + fades in 400ms; content panel fades in 300ms (delay 200ms); first tab auto-activates 500ms after section enter

---

### 7. Testimonials — Masonry Wall

- **Component pattern**: Masonry Wall — all testimonial cards visible at once in a 3-column masonry layout, varying heights based on quote length. No carousel or navigation needed; the density of visible social proof reads as overwhelming positive evidence. Chosen as distinct from both carousel (ClingPool v1) and stacked-quotes (ClingPool v2).
- **Background**: #f5f0ff
- **Layout**: 3-column masonry (CSS columns: 3) on desktop, 2-column on tablet, 1-column mobile; max-width 1200px; py-24; column-gap 20px; break-inside avoid per card
- **Heading**: bronze hairline + label ("What Clients Say"); h2 Syne 800 52px text-primary; centered above the masonry grid
- **One item anatomy**: Card — bg #ffffff; border 1px #e8d5f0; border-radius 0 (sharp, no rounding); padding 28px 24px; top: quotation mark " in Syne 800 64px #c011d2 at 20% opacity, line-height 0.7; quote text Plus Jakarta Sans 400 15px text-primary, font-style italic, leading-relaxed; bottom divider — 1px #e8d5f0; author row — small circle avatar (40px, bg #8a0c96, initials in white Syne 600 14px) left; author name Syne 600 14px text-primary; dot separator "·" in #c18c5b; city Plus Jakarta Sans 400 13px text-secondary; 5-star row in #c18c5b below name
- **Interaction model**: Card hover — border-color transitions from #e8d5f0 to #c011d2 in 200ms; quotation mark opacity rises from 20% to 40%; no lift, no shadow (breaking prior patterns)
- **Animation model**: Scroll-triggered — cards in column 1 fade in (delay 0ms), column 2 (delay 120ms), column 3 (delay 240ms); each card within column staggered 80ms; animation: opacity 0→1 + translateY(8px)→0

---

### 8. FAQ — Split Panel

- **Component pattern**: Split Panel — questions listed on the left panel (40% width); clicking a question highlights it and instantly displays the answer in the right panel (60% width). Only one question active at a time. Chosen as distinct from expand-accordion (ClingPool v1), tab-categories, and numbered-reveal — provides a desktop-centric, information-rich feel without requiring vertical space expansion.
- **Background**: #1a0a1e (deep plum)
- **Layout**: 1200px max-width; py-24; left panel border-right 1px #c011d2 at 25% opacity; right panel padded 0 0 0 56px; min-height 480px; decorative duct-ring SVG at 8% opacity in top-right corner of section
- **Heading**: bronze hairline + label ("Common Questions"); h2 Syne 800 48px #FFFFFF; above left panel (spans full width then splits)
- **One item anatomy**: Question row — 56px min-height; Syne 600 15px; inactive: text-white/60, no background; active: text-white, 2px left-border in #c18c5b (bronze), bg rgba(192,17,210,0.12) (slight magenta tint), transition 200ms. Answer panel — Plus Jakarta Sans 400 17px leading-relaxed; color #FFFFFF at 85% opacity; first sentence Syne 600 18px #FFFFFF 100% opacity acting as answer headline; answer fades in via opacity 0→1 cross-fade 200ms ease-out
- **Interaction model**: Click question — left border appears + bg tints in 150ms; answer panel cross-fades (200ms); scroll within right panel if answer is long (max-height 360px, overflow-y auto, custom scrollbar in magenta thin track)
- **Animation model**: Scroll-triggered — left panel slides in from left (translateX -20px → 0, 500ms ease-out); right panel slides in from right (translateX 20px → 0, 500ms ease-out, delay 100ms); first question auto-activates on enter

---

### 9. Areas — Hover-Fill Card Grid

- **Component pattern**: Hover-Fill Card Grid — city/area names displayed on minimal white cards; hovering floods the card with primary magenta, turns the name white, and reveals a one-line service descriptor. Chosen to be fast, scannable, and dramatic — the magenta flood on hover is the interaction highlight rather than a secondary decoration.
- **Background**: #ffffff
- **Layout**: 4-column grid desktop, 3-column tablet, 2-column mobile; max-width 1280px; py-20; gap 2px (tight grid); each card min-height 96px
- **Heading**: bronze hairline + label ("Service Areas"); h2 Syne 800 48px text-primary left-aligned above grid
- **One item anatomy**: Card — bg #ffffff; border 1px #e8d5f0; padding 20px 24px; city name Syne 700 20px text-primary; small location pin icon (16px, #c011d2) left of city name; descriptor line Plus Jakarta Sans 400 12px text-secondary (hidden by default, appears on hover); bottom of card a thin 2px bottom-border in #c011d2 at 0% opacity (transitions to full opacity on hover)
- **Interaction model**: Hover — bg floods from transparent to #c011d2 in 180ms ease-out (not a lift, not a shadow — a background color flood); city name color transitions white; location pin icon transitions white; descriptor line fades in opacity 0→1 in 150ms (delay 60ms); bottom border appears in #c18c5b (bronze) replacing the magenta border in final state
- **Animation model**: Scroll-triggered — cards appear in row-by-row waves, each row delayed 80ms; within each row cards appear left-to-right 40ms stagger; animation: opacity 0→1 + scale 0.97→1.0

---

### 10. CTA — Floating Card

- **Component pattern**: Floating Card — the CTA content lives inside a large rounded card (border-radius 20px) that floats centered over a deep-dark section background, with a box-shadow creating elevation. The card itself is the magenta brand color, making the CTA feel like an inset element in the page rather than a flat section. Chosen as distinct from centered-minimal (ClingPool v1) and full-bleed-image (ClingPool v2).
- **Background**: #150a18 (very deep plum, slightly lighter than #1a0a1e, distinguished by subtle texture); radial gradient halo (rgba(192,17,210,0.15) at center) behind the card
- **Layout**: card max-width 820px, centered, py-16 px-12; section py-32; card shadow: 0 32px 80px rgba(192,17,210,0.35) + 0 0 0 1px #c011d2 at 30% opacity; decorative duct-ring SVG (480px) partially visible behind card at 8% opacity
- **Headline**: Syne 800 48px #FFFFFF centered; second line in #c18c5b (bronze) for the action phrase
- **Button**: Two buttons centered — filled white (bg-white, text #c011d2, rounded-full, 56px tall, px-10, hover: bg #f5f0ff); ghost (2px white border, text-white, same size, hover: bg rgba(255,255,255,0.1))
- **Interaction model**: Primary button hover — bg #ffffff → #f5f0ff in 200ms + scale(1.03); ghost button hover — bg fills rgba(255,255,255,0.1) in 200ms; card itself has a very subtle hover — box-shadow brightens slightly
- **Extras**: Phone number above headline in Plus Jakarta Sans 600 28px #c18c5b (bronze); small "No obligation · Free estimates" subtext below buttons in Plus Jakarta Sans 400 13px white/50%; section-level radial glow pulses slowly (8s ease-in-out infinite, scale 0.95→1.05 on the gradient, very subtle)
- **Animation model**: Scroll-triggered — card scales from 0.95→1.0 + fades in over 500ms ease-out; phone number fades in 300ms; headline fades in 400ms (delay 100ms); buttons appear 350ms (delay 250ms)

---

## Footer

- **Background**: #0f0612 (deepest plum, slightly darker than Surface Dark)
- **Layout**: 4-column grid (Logo+description / Services / Areas / Contact); 1280px max-width; py-16; bottom row: copyright left, social icons right
- **Logo treatment**: logo image max-height 40px; below logo: Plus Jakarta Sans 400 14px white/50% company tagline, 2 lines max
- **Link style**: Plus Jakarta Sans 400 14px, color white/60%; hover → color white + underline transition 150ms; column headers Syne 600 12px uppercase tracking-widest #c18c5b (bronze)
- **Bottom bar**: 1px border-top #c011d2 at 15% opacity; copyright Plus Jakarta Sans 400 12px white/40% left; 4 social icons (SVG, 20px, white/40% → white on hover) right

---

## Global Rules

- **Section padding**: py-24 (96px top/bottom) for content sections; py-16 (64px) for StatsBar and compact sections
- **Max content width**: max-w-7xl (1280px) for most sections; max-w-5xl (1024px) for narrow sections (FAQ, CTA card, BeforeAfter)
- **Border radius default**: 0 (sharp/none) for cards, containers, and image frames — the clinical, precision-instrument feel requires no rounding on structural elements; rounded-full exclusively for buttons and pill badges; 20px for the CTA floating card only
- **Image treatment**: No global filter applied; images use object-fit cover; no consistent overlay unless specified per section; images in Services grid have no border, no rounded corners
- **Animation philosophy**: Scroll-triggered (Intersection Observer); clip-path wipe for headings; opacity+translateY for cards; cross-fade for panel swaps; all durations between 150ms–600ms; no spring physics; no stagger longer than 80ms per item
- **Text density**: standard — cards have a headline + 1–2 lines of description; testimonials show full quotes; FAQ shows complete answers
