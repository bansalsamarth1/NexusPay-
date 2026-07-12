# XTech Banking Ledger — Frontend Specification

## Design Philosophy

**Aesthetic Direction**: Glassmorphism × Cyberpunk Neon — dark deep-space backgrounds with vibrant neon green (#00FF85) and electric lime accents, layered frosted glass cards, glowing borders, and fluid motion. Think "luxury bank terminal from 2035." Every panel floats. Every button pulses. Every number glows.

**Color Palette**

```
--bg-void:         #030A06        /* Near-black deep green-black base */
--bg-surface:      #060F09        /* Main page background */
--bg-panel:        #0A1A0E        /* Secondary panels */
--glass-bg:        rgba(10, 30, 15, 0.55)   /* Frosted glass fill */
--glass-border:    rgba(0, 255, 133, 0.15)  /* Glass rim glow */
--glass-highlight: rgba(0, 255, 133, 0.06)  /* Inner shine layer */

--neon-primary:    #00FF85        /* Core neon green (XTech brand) */
--neon-lime:       #AAFF00        /* Electric lime (accents, highlights) */
--neon-teal:       #00FFD1        /* Teal variant for secondary CTAs */
--neon-glow:       rgba(0, 255, 133, 0.35)  /* Diffuse ambient glow */

--text-primary:    #FFFFFF        /* Headlines */
--text-secondary:  #B8D4BE        /* Body / descriptions */
--text-muted:      #5A7A62        /* Labels, placeholders */
--text-accent:     #00FF85        /* Neon text for emphasis */

--card-silver:     linear-gradient(135deg, #C0C0C0, #E8E8E8, #9A9A9A)
--card-gold:       linear-gradient(135deg, #C9A84C, #F5D07A, #A07830)
--card-dark:       linear-gradient(135deg, #1A1A2E, #2D2D4E, #0A0A1A)

--danger:          #FF4545
--warning:         #FFAA00
--success:         #00FF85
```

**Typography**

```
Display Font:  "Syne" (Google Fonts) — weights 700, 800
               Used for: hero headline, section titles, stat numbers
Body Font:     "DM Sans" (Google Fonts) — weights 300, 400, 500
               Used for: descriptions, labels, nav, body text
Mono Font:     "JetBrains Mono" (Google Fonts) — weights 400, 600
               Used for: card numbers, transaction IDs, amounts
```

**Motion Principles**
- All transitions: `cubic-bezier(0.23, 1, 0.32, 1)` (ease-out-expo)
- Hover card lifts: `translateY(-6px)` + glow intensifies
- Button press: `scale(0.97)` for 120ms then spring back
- Neon elements: subtle `box-shadow` pulse via `@keyframes neon-breathe`
- Page load: staggered fade-in-up with `animation-delay` per section (0ms, 80ms, 160ms…)
- Parallax: hero card floats with `transform: rotate3d()` on mouse move (tilt.js style)
- Scroll: sections reveal with `IntersectionObserver` + `opacity 0→1, translateY 30px→0`

---

## Layout Structure

```
[NAV]
[HERO SECTION]
[STATS BAR]
[BEST IN ALL — FEATURES STRIP]
[CARD TYPE SECTION]
[LEDGER / DASHBOARD PREVIEW]  ← new for banking ledger
[FAQ ACCORDION]
[HELP CTA BLOCK]
[FOOTER]
```

Grid: 12-column, max-width `1280px`, centered, `padding: 0 40px`
Mobile breakpoint: `768px` (single column, stacked)

---

## 1. Navigation Bar

**Layout**: Fixed top, full-width, `height: 72px`
**Background**: `rgba(3, 10, 6, 0.75)` + `backdrop-filter: blur(20px) saturate(180%)`
**Border Bottom**: `1px solid rgba(0, 255, 133, 0.1)`
**Shadow**: `0 1px 30px rgba(0, 255, 133, 0.05)`

**Left**: Logo mark — `> XTech` in Syne 700, color `--neon-primary`. The `>` is a neon chevron, the `XTech` is white.

**Center**: Nav links — `About · Services · Contact Us` in DM Sans 400, `14px`, color `--text-secondary`. On hover: color transitions to `--neon-primary` + underline grows from center (CSS `::after` pseudo, `width 0→100%`).

**Right**:
- `Login` button: ghost style — `border: 1px solid rgba(0,255,133,0.3)`, background transparent, color `--text-secondary`. Hover: border brightens to `--neon-primary`, color white.
- `Sign Up` button: filled — `background: --neon-primary`, `color: #030A06` (dark text on bright bg), `border-radius: 8px`, `font-weight: 600`. Hover: `background: --neon-lime`, glow `box-shadow: 0 0 20px rgba(0,255,133,0.5)`.

---

## 2. Hero Section

**Layout**: Full viewport height (`100vh`), two-column grid (55% text / 45% visual)
**Background**:
- Base: `--bg-surface`
- Radial gradient blob behind cards: `radial-gradient(ellipse 60% 60% at 70% 50%, rgba(0,255,133,0.12) 0%, transparent 70%)`
- Noise texture overlay: SVG feTurbulence at 3% opacity for grain depth

**Left Column — Text Block**
- Pre-label: `Banking made` in Syne 800, `72px`, color white
- Highlight word: `simply` in Syne 800, `72px`, color `--neon-primary`, with text-shadow `0 0 40px rgba(0,255,133,0.6)`
- Continuation: `for you.` in Syne 800, `72px`, color white
- Body copy: DM Sans 300, `16px`, `line-height: 1.7`, color `--text-secondary`, max-width `420px`, margin-top `24px`
- CTA row (margin-top `40px`):
  - Primary: `Get started` — pill button, `background: --neon-primary`, `color: #030A06`, `padding: 14px 32px`, `border-radius: 50px`, `font-weight: 600`, neon drop-shadow
  - Secondary: `▶ Watch video` — icon + text, transparent, color white. The play icon is a circle with neon border `2px solid --neon-primary` containing a white triangle

**Right Column — Floating Cards Visual**
- Two credit cards rendered in HTML/CSS (no images needed):
  - Back card (rotated `rotate(-12deg) translateX(30px) translateY(10px)`): gold gradient `--card-gold`, VISA logo bottom-right in italic serif, card number in JetBrains Mono
  - Front card (slight tilt `rotate(6deg)`): silver/white gradient `--card-silver`, more prominent, VISA text, chip rectangle in gold
- Both cards: `border-radius: 16px`, `box-shadow: 0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(0,255,133,0.15)`
- Floating animation: `@keyframes float { 0%,100%{transform:...translateY(0)} 50%{transform:...translateY(-12px)} }` looping 4s ease-in-out

---

## 3. Stats Bar

**Layout**: Full-width strip, `padding: 40px 0`, border top and bottom `1px solid rgba(0,255,133,0.08)`
**Background**: `rgba(0,255,133,0.03)`

**3 stats, centered, equal-width columns, separated by vertical dividers (`1px solid rgba(0,255,133,0.1)`):**

| Stat | Label |
|------|-------|
| `200K+` | Business using XTech |
| `20M+` | Transactions processed |
| `20%` | Online users transaction |

- Numbers: Syne 800, `48px`, color `--neon-primary`, text-shadow glow
- Labels: DM Sans 400, `13px`, color `--text-muted`, `letter-spacing: 0.08em`, uppercase
- On scroll-enter: numbers count up via JS (0 → final value over 1.2s, `requestAnimationFrame`)

---

## 4. Best in All — Features Strip

**Heading**: `Best in All.` — Syne 700, `42px`, color `--neon-primary`, centered, glow

**3 icon blocks, horizontally centered, `gap: 80px`**

Each block:
- Icon: `64px × 64px` glass circle — `background: rgba(0,255,133,0.08)`, `border: 1px solid rgba(0,255,133,0.2)`, `backdrop-filter: blur(10px)`, centered SVG icon in neon green
- Icon 1: Circular arrows (refresh/speed)
- Icon 2: Phone with signal waves (mobile)
- Icon 3: Shield with checkmark (security)
- Label below: DM Sans 500, `14px`, color `--text-secondary`
- Hover: icon border brightens, icon glows, subtle scale `1.05`

---

## 5. Card Type Section

**Heading**: `Card Type.` — Syne 700, `42px`, color `--neon-primary`, left-aligned (right side of screen)

**Layout**: 3-column card grid, `gap: 24px`

**Each Card Component**:

```
┌─────────────────────────────┐
│  [Mini credit card visual]  │  ← 3D HTML/CSS card, 120px wide
│  VISA logo                  │
├─────────────────────────────┤
│  Silver Card                │  ← Syne 600, 18px, neon-primary
│  Lorem ipsum body text...   │  ← DM Sans 400, 13px, text-secondary
│  [View More →]              │  ← neon pill button
└─────────────────────────────┘
```

**Glass card container**:
- `background: rgba(10, 30, 15, 0.55)`
- `border: 1px solid rgba(0, 255, 133, 0.15)`
- `border-radius: 20px`
- `backdrop-filter: blur(16px)`
- `padding: 28px 24px`
- Inner top highlight: `box-shadow: inset 0 1px 0 rgba(255,255,255,0.06)`
- Outer glow on hover: `box-shadow: 0 0 40px rgba(0,255,133,0.12)`
- Hover: `translateY(-8px)` transition 300ms

**3 card variants**:
1. Silver Card — mini card uses `--card-silver`
2. Gold Card — mini card uses `--card-gold`
3. Dark/Platinum — mini card uses `--card-dark`

**"View More" button**: full-width, `background: --neon-primary`, `color: #030A06`, `border-radius: 8px`, `font-weight: 600`, `padding: 10px`, hover glows

---

## 6. Banking Ledger / Dashboard Preview (New Core Section)

> This is the primary new section for the banking ledger app.

**Section heading**: `Your Ledger.` — Syne 800, `52px`, white + `simply` style accent on `Ledger`

**Layout**: Full-width glass dashboard panel, `border-radius: 24px`, glass styling

**Dashboard sub-sections**:

### 6a. Balance Overview Strip
Horizontal row, 3 glass tiles:

| Tile | Content |
|------|---------|
| Total Balance | `$48,250.00` — Syne 700 36px neon-primary |
| Income (Month) | `+$12,400` — neon-teal |
| Expenses (Month) | `-$3,820` — danger red |

Each tile: glass card, `padding: 24px`, `border-radius: 16px`, icon top-left (SVG), label DM Sans 400 muted, value Syne 700

### 6b. Transaction Table
Full-width inside the dashboard panel.

**Table header row**: DM Sans 500 12px uppercase letter-spaced, `--text-muted`, `border-bottom: 1px solid rgba(0,255,133,0.1)`

**Columns**: `Date · Description · Category · Amount · Status`

**Each row**:
- `padding: 16px 0`
- `border-bottom: 1px solid rgba(255,255,255,0.04)`
- Hover: row background `rgba(0,255,133,0.04)` + left-border `3px solid --neon-primary` appears
- Date: JetBrains Mono 400 13px text-muted
- Description: DM Sans 500 14px white
- Category pill badge: `border-radius: 50px`, `padding: 3px 10px`, `font-size: 11px`
  - Food: `background: rgba(255,170,0,0.15)`, `color: #FFAA00`
  - Transfer: `background: rgba(0,255,133,0.15)`, `color: --neon-primary`
  - Utilities: `background: rgba(0,209,209,0.15)`, `color: --neon-teal`
  - Shopping: `background: rgba(170,0,255,0.15)`, `color: #CC88FF`
- Amount: JetBrains Mono 600 15px — green if positive, `--danger` if negative
- Status badge: `Completed` in small pill — `background: rgba(0,255,133,0.1)`, `border: 1px solid rgba(0,255,133,0.3)`, neon text. `Pending` in amber.

**At least 6 sample rows visible**, rest behind a "Load more" neon button.

### 6c. Mini Chart (Spending Trend)
Right sidebar of dashboard (30% width):
- Canvas-based line chart (Chart.js or pure SVG path)
- Grid lines: `rgba(0,255,133,0.06)`
- Line: stroke `--neon-primary`, stroke-width 2px, smooth curve
- Fill below line: gradient from `rgba(0,255,133,0.2)` at line to transparent
- Data points: `4px` circles, filled neon, glowing on hover tooltip
- Tooltip: glass card `backdrop-filter: blur(10px)`, neon border, JetBrains Mono value

---

## 7. FAQ Accordion

**Layout**: Two-column — left 40% (heading + help text), right 60% (accordion items)

**Left**:
- Heading: `We are here to help you` — Syne 700 `38px`, white (multi-line)
- Body: DM Sans 400 14px `--text-secondary`
- CTA: `Contact Us` button — glass style with neon border, on hover fills neon

**Right — Accordion Items**:

Each item:
- `border-bottom: 1px solid rgba(0,255,133,0.1)`
- `padding: 20px 0`
- Header row: DM Sans 500 15px white + chevron icon (right-aligned) in neon
- On open: chevron rotates 180°, body text fades in with `max-height` transition
- Active item background: `rgba(0,255,133,0.03)`
- Body text: DM Sans 400 14px `--text-secondary`, `line-height: 1.7`

**3 default items**:
1. "How much will XTech charge?" (open by default)
2. "How can I apply?"
3. "Repair shops steal parts?"

---

## 8. Footer

**Background**: `--bg-void`, `border-top: 1px solid rgba(0,255,133,0.08)`
**Layout**: Two rows

**Row 1**: Logo left (`> XTech`), `About` link right in DM Sans 400 `--text-muted`

**Row 2**: `© 2025 XTech. All rights reserved.` — DM Sans 400 12px `--text-muted`, centered

---

## Glassmorphism System (Reusable Classes)

```css
.glass-card {
  background: rgba(10, 30, 15, 0.55);
  border: 1px solid rgba(0, 255, 133, 0.15);
  border-radius: 20px;
  backdrop-filter: blur(16px) saturate(160%);
  -webkit-backdrop-filter: blur(16px) saturate(160%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.06),
    0 8px 32px rgba(0, 0, 0, 0.4),
    0 0 0 0 rgba(0, 255, 133, 0);
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.glass-card:hover {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 16px 48px rgba(0, 0, 0, 0.5),
    0 0 40px rgba(0, 255, 133, 0.12);
  transform: translateY(-6px);
}

.neon-btn {
  background: #00FF85;
  color: #030A06;
  border: none;
  border-radius: 50px;
  padding: 12px 28px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.23, 1, 0.32, 1);
  box-shadow: 0 0 0 rgba(0, 255, 133, 0);
}

.neon-btn:hover {
  background: #AAFF00;
  box-shadow: 0 0 24px rgba(0, 255, 133, 0.55), 0 4px 16px rgba(0,0,0,0.3);
  transform: translateY(-2px);
}

.neon-btn:active {
  transform: scale(0.97);
}

.glass-input {
  background: rgba(0, 255, 133, 0.04);
  border: 1px solid rgba(0, 255, 133, 0.2);
  border-radius: 10px;
  color: white;
  padding: 12px 16px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.glass-input:focus {
  border-color: rgba(0, 255, 133, 0.6);
  box-shadow: 0 0 0 3px rgba(0, 255, 133, 0.1);
}
```

---

## Neon Glow Animations

```css
@keyframes neon-breathe {
  0%, 100% { text-shadow: 0 0 20px rgba(0,255,133,0.5), 0 0 40px rgba(0,255,133,0.3); }
  50%       { text-shadow: 0 0 30px rgba(0,255,133,0.8), 0 0 60px rgba(0,255,133,0.5); }
}

@keyframes float {
  0%, 100% { transform: rotate(-12deg) translateY(0px);   }
  50%       { transform: rotate(-12deg) translateY(-14px); }
}

@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0);    }
}

@keyframes scan-line {
  0%   { top: -5%; }
  100% { top: 105%; }
}

/* Ambient scan line on hero — thin horizontal line sweeping down */
.hero::after {
  content: '';
  position: absolute;
  left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(0,255,133,0.4), transparent);
  animation: scan-line 6s linear infinite;
  pointer-events: none;
}
```

---

## Background Ambient Blobs

Place these absolutely-positioned divs in the page background layer (`z-index: -1`):

```
Blob 1: top-right hero area
  width: 600px, height: 600px
  background: radial-gradient(circle, rgba(0,255,133,0.10) 0%, transparent 70%)
  filter: blur(80px)

Blob 2: bottom-left card section
  width: 400px, height: 400px
  background: radial-gradient(circle, rgba(0,209,209,0.08) 0%, transparent 70%)
  filter: blur(60px)

Blob 3: center dashboard
  width: 800px, height: 400px
  background: radial-gradient(ellipse, rgba(0,255,133,0.06) 0%, transparent 70%)
  filter: blur(100px)
```

---

## CSS Credit Card Component (HTML-only, no images)

```html
<div class="credit-card card-silver">
  <div class="card-chip"></div>
  <div class="card-number">1234  5678  9000  0000</div>
  <div class="card-footer">
    <div class="card-expiry">05/28</div>
    <div class="card-brand">VISA</div>
  </div>
</div>
```

```css
.credit-card {
  width: 320px;
  height: 200px;
  border-radius: 18px;
  padding: 24px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 30px 80px rgba(0,0,0,0.6);
}

.card-silver {
  background: linear-gradient(135deg, #C8C8C8 0%, #F0F0F0 40%, #9A9A9A 70%, #E0E0E0 100%);
}

.card-gold {
  background: linear-gradient(135deg, #C9A84C 0%, #F5D07A 40%, #A07830 70%, #D4AF60 100%);
}

.card-chip {
  width: 44px;
  height: 34px;
  border-radius: 6px;
  background: linear-gradient(135deg, #D4AF37, #FFD700, #C8A000);
  border: 1px solid rgba(0,0,0,0.2);
}

.card-number {
  font-family: 'JetBrains Mono', monospace;
  font-size: 18px;
  letter-spacing: 0.15em;
  color: rgba(0,0,0,0.75);
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.card-brand {
  font-style: italic;
  font-size: 28px;
  font-weight: 900;
  font-family: serif;
  color: rgba(0,0,0,0.6);
  letter-spacing: -1px;
}
```

---

## Page Load Sequence

```
0ms:    Nav fades in (opacity 0→1, blur clears)
80ms:   Hero text block animates up (fade-in-up)
160ms:  Hero cards float in from right (translateX 60→0, opacity 0→1)
300ms:  Stats bar reveals
450ms:  Feature icons stagger in (3 icons × 80ms delay each)
```

Scroll-triggered (IntersectionObserver threshold 0.15):
- Card section: cards stagger in left-to-right, 100ms apart
- Dashboard: wipes in from bottom
- FAQ: slides up per item

---

## Responsive Breakpoints

**≥1280px**: Full layout as described  
**768px–1279px**: Nav collapses to hamburger; 2-col hero; cards 2-column  
**<768px**: Single column everything; hero stacks (text then cards); stats vertical; dashboard table scrollable horizontally  

Mobile nav: Slide-in drawer from right, glass background, full-height, neon-bordered links

---

## Accessibility Notes

- All neon-green on dark: contrast ratio ≥ 4.8:1 (AA compliant)
- Focus states: visible neon outline `outline: 2px solid --neon-primary; outline-offset: 3px`
- Accordion: ARIA `aria-expanded`, `role="button"`, keyboard navigable
- Reduced motion: `@media (prefers-reduced-motion: reduce)` disables float, scan-line, count-up animations; keeps opacity transitions only
- Alt text on all card images

---

## Tech Stack Recommendation (for Antigravity build)

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS v4 (custom CSS vars registered) + CSS Modules for complex animations
- **Charts**: Recharts or Chart.js for ledger spend trend
- **Animation**: Framer Motion for mount/exit + CSS for loops
- **Fonts**: Google Fonts (Syne, DM Sans, JetBrains Mono) via `<link>` in `index.html`
- **Icons**: Lucide React (lightweight, tree-shakeable)
- **State**: Zustand or React Context for ledger data

---

*End of Frontend Specification — XTech Banking Ledger*