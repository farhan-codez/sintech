# SINTIM Luxury Rides - Design Plan

Static multi-page site. Black + gold, hybrid of the two AI references.
Status: **planning - not built yet.**

---

## 1. The brief

**Who:** SINTIM Luxury Rides - premium car rental, sales, servicing, detailing,
towing and chauffeur hire in Accra, Ghana.

**Audience:** affluent Ghanaians, expats, tourists, corporate accounts, and
event/wedding hire. They are judging the *caliber* of the cars in the first
three seconds. The site's job is to look like it belongs next to the product.

**Primary job of the page:** get someone to open a WhatsApp chat or browse the
fleet. Every section should feed one of those two actions.

**The references gave us:** black + gold, badge-style display type,
photography-led hero, a booking search bar, a broad services list, WhatsApp as
the dominant contact channel.

---

## 2. The one idea

> **Gold is a light source, not a paint.**

The AI references coat everything in gold gradient - every heading, every card
border, every icon, every button. That is why they read cheap: gold becomes
wallpaper and stops meaning anything.

Here, black is the *material* (car paint at night) and gold appears only where
light would actually catch an edge:

- the primary button
- the price on a car
- the active nav indicator
- the focus ring
- **one** gradient, on the hero wordmark

Everything else is bone-white text on near-black, separated by cool neutral
hairlines. When gold shows up, it reads as expensive because it is rare.

**The memorable moment:** the `SINTIM` wordmark in the hero, set enormous in
wide heavy Archivo, with a single specular light-sweep passing across the
letterforms once on load - light catching a chrome badge. Nothing else on the
site animates on its own.

---

## 3. Tokens

### Colour

| Token | Hex | Role |
|---|---|---|
| `--night` | `#08080A` | page base - the paint |
| `--carbon` | `#101013` | raised surface (header, panels, inputs) |
| `--hairline` | `#2A2A30` | cool neutral dividers - deliberately **not** gold |
| `--gold` | `#C8A24B` | the accent. Flat. Never gradient except §2. |
| `--gold-hi` | `#F2D98D` | highlight stop for the one hero sweep |
| `--bone` | `#EFECE4` | primary text + the light-section background |
| `--muted` | `#9C978C` | secondary text - 16px and above only |

Contrast (all pass AA, most pass AAA):
bone on night ≈ 17:1 · gold on night ≈ 8.6:1 · night on gold button ≈ 8.6:1 ·
muted on night ≈ 6.9:1

### Type

Two families, clearly distinct jobs. Both verified live on Google Fonts.

| Role | Face | Setting |
|---|---|---|
| Display / wordmark | **Archivo** `font-stretch: expanded`, 800 | Uppercase, tracking `+0.02em`. Car-badge voice. |
| Nav, buttons, labels | **Archivo** `normal` width, 600 | Uppercase only for nav + the primary CTA. |
| Body, headlines in prose | **Newsreader** 400 / italic | 1.65 line-height, max 68 characters. Editorial voice. |
| Prices & figures | **Archivo** 600, `font-variant-numeric: tabular-nums` | So columns align. |

The width axis is the contrast engine: `SINTIM` at `expanded/800` sits directly
above Newsreader body copy, and the two never need a third face.

**Cut entirely:** the script font in both references, the gold gradient text,
and the repeated "Drive Luxury. Live the Experience." - the tagline appears
**once per page**, in the footer.

### Space & shape

- 8px base rhythm; section padding `clamp(72px, 10vw, 140px)`.
- Radius `2px` on controls, `0` on imagery. No soft drop shadows anywhere -
  separation comes from hairlines and surface value.
- Content column `min(1200px, 92vw)`, centred. Body copy never exceeds 68ch.

### Light / dark rhythm

Home stays fully dark - it is the showpiece and matches the references.
Inner pages (`about`, `contact`, `services`) open dark, then drop into a
**bone section** for long-form reading. Gold on bone is still clearly the same
brand, and it stops a six-page near-black site from becoming fatiguing.

*Open to discussion - if the client wants unbroken black everywhere, the token
swap is one line.*

---

## 4. Layout

### Home wireframe

```
┌────────────────────────────────────────────────────────────────┐
│ ◆ SINTIM    Home Services Cars Partners About Contact   (WA)   │ sticky
├────────────────────────────────────────────────────────────────┤
│                                                                │
│   SINTIM                          ┌──────────────────────────┐ │
│   LUXURY RIDES                    │                          │ │
│                                   │   [hero photograph]      │ │
│   Drive luxury. Live the          │   night, single key light│ │
│   experience.                     │   on the grille          │ │
│                                   │                          │ │
│   Rent or buy a premium car in    └──────────────────────────┘ │
│   Accra - with servicing,                          1 of 3  ●○○ │
│   detailing and chauffeur hire.                              │ │
│                                                                │
│   [Browse the fleet]   [Chat on WhatsApp]                      │
│                                                                │
│   ┌──────────┬──────────┬──────────┬──────────┬──────────┐     │
│   │ Service ▾│ Type ▾   │ Location ▾│ Date ▾  │ [Search] │     │
│   └──────────┴──────────┴──────────┴──────────┴──────────┘     │
├────────────────────────────────────────────────────────────────┤
│  IN THE FLEET                                    View all -    │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐      │
│  │                │ │                │ │                │      │
│  │   [photo]      │ │   [photo]      │ │   [photo]      │      │
│  │                │ │                │ │                │      │
│  ├────────────────┤ ├────────────────┤ ├────────────────┤      │
│  │ Mercedes S-Class│ │ BMW 7 Series  │ │ Range Rover    │      │
│  │ from $120,000  │ │ from $110,000 │ │ from $100,000  │      │ ← gold,
│  └────────────────┘ └────────────────┘ └────────────────┘      │   tabular
├────────────────────────────────────────────────────────────────┤
│  WHAT WE DO                                                    │
│  ────────────────────────────────────────────────────────────  │
│  [icon]  Car Sales        Buy premium vehicles with confidence -│
│  ────────────────────────────────────────────────────────────  │
│  [icon]  Car Rentals      Rent the perfect car for any occasion -│
│  ────────────────────────────────────────────────────────────  │
│  ... 5 more rows, hairline divided, thumbnail reveals on hover  │
├────────────────────────────────────────────────────────────────┤
│  12 yrs · 40+ cars · 900 clients      quiet hairline strip     │
├────────────────────────────────────────────────────────────────┤
│  [partner logo strip]                                          │
├────────────────────────────────────────────────────────────────┤
│  CTA band                                    [Get in touch]    │
├────────────────────────────────────────────────────────────────┤
│  logo  phone · whatsapp · email · Accra, Ghana   social         │
│  © 2026 Sintim Luxury Rides            Drive luxury. Live the… │
└────────────────────────────────────────────────────────────────┘
```

**Deliberate calls in this layout:**

1. **Search bar lives in the hero** (from Image 2) - it is the one live
   interaction and the clearest statement that this is a rental business.
   It submits to `cars.html?service=…&type=…&location=…&date=…`.
2. **Services are rows, not seven cards.** This kills the single biggest AI
   tell (seven identical rounded cards with soft shadows) and gives each of the
   seven services a full line of description instead of eight cramped words.
   Rows are separated by hairlines - information structure, not decoration.
   Hover reveals a thumbnail: motion that answers the user's action.
3. **Cars are full-bleed images sitting on a baseline rule**, with the price
   in gold tabular figures beneath. No card chrome, no shadows.
4. **No numbered markers** (`01–07`) - the services are a set, not a sequence,
   so numbering would encode false information.
5. **- appears only on text links that navigate.** Never on primary buttons.

### Page map

| Page | Contents |
|---|---|
| `index.html` | Hero + search, featured fleet, 7 service rows, stats strip, partner strip, CTA |
| `services.html` | All seven services as alternating image/copy rows, full descriptions, CTA |
| `cars.html` | Filter bar (service, make, body, price, availability), car grid, empty state, per-car WhatsApp CTA |
| `partners.html` | Partner logo grid, short copy, "become a partner" CTA |
| `about.html` | Story, values, gallery, location - opens the bone reading section |
| `contact.html` | Phone / WhatsApp / email / Accra address, form, hours, map placeholder |

Nav matches both references exactly: Home · Our Services · Our Cars · Partners ·
About Us · Contact · WhatsApp pill.

### File structure

```
sintech/
├── index.html   services.html   cars.html
├── partners.html   about.html   contact.html
├── assets/
│   ├── css/styles.css
│   ├── js/main.js        header, mobile nav, hero sweep, service hover, search
│   ├── js/cars.js        listing filter + query-param reading
│   ├── img/  hero/ fleet/ services/ partners/
│   └── svg/logo.svg
├── DESIGN.md
└── README.md             asset swap table for the client
```

---

## 5. Components

- **Header** - transparent over the hero, gains `--carbon` + hairline bottom on
  scroll. Active page gets a gold underline, not a filled pill (Image 1's filled
  gold pill overweights the nav). Mobile: full-height drawer.
- **Buttons** - two kinds only. *Solid gold* (one per section, maximum) and
  *hairline outline* (secondary). Radius 2px, no shadow.
- **WhatsApp** - outline button in the header, solid in the footer and on car
  cards. `wa.me` deep link with a prefilled message naming the car.
- **Car card** - image, name, one spec line (`2023 · Automatic · 5 seats`),
  price. Entire card is the link. Hover: image scales 1.03, gold rule extends.
- **Service row** - icon · name · description · arrow, hairline below.
- **Form** - `--carbon` inputs, hairline borders, gold focus ring, labels above
  fields (never placeholder-only).
- **Footer** - contact block, nav repeat, socials, copyright, tagline once.

---

## 6. Motion

Budget: **one** self-starting moment, everything else answers a click.

| Moment | Behaviour |
|---|---|
| Page load | `SINTIM` light-sweep, once, ~1.1s. Then search bar fades up. |
| Scroll | Header solidifies. Nothing else moves on its own. |
| Hover | Service thumbnail reveal, car image scale, nav underline draw. |
| Focus | 2px gold ring, 2px offset, on every interactive element. |

`prefers-reduced-motion: reduce` disables the sweep and all reveals; states
still change, just instantly.

---

## 7. What we changed from the AI references

| Reference trait | Our version | Why |
|---|---|---|
| Gold gradient on every heading | One gradient, hero wordmark only | Gold stops meaning anything when it is everywhere |
| Seven identical rounded cards | Hairline-divided service rows | Biggest single AI tell; rows also fit the copy |
| Script font, 3 placements | Cut. Newsreader italic, sparingly | Script reads as decoration, not voice |
| `PREMIUM AUTO SOLUTIONS` tracked eyebrow | Cut | Tracked all-caps eyebrow above headings is template chrome |
| Middle-dot meta strings (`A · B · C`) | Plain sentences | Same tell |
| `01 – 07` numbering on services | No numbers | They are a set, not a sequence |
| `-` on every button and link | - on navigating text links only | Habitual arrows flatten the hierarchy |
| Rounded cards + soft grey shadow | Radius 0–2px, hairlines, no shadows | Separation from value and rule, not blur |
| Tagline in hero *and* footer *and* band | Once per page, footer | Repetition is filler |
| 3 near-identical car cards with chrome | Full-bleed image + baseline rule | The photograph is the product; frame it, don't box it |

---

## 8. Assets & placeholders

Nothing real exists yet. Plan:

1. **Logo** - designed as SVG by us. A badge: a wide angular grille plate
   holding a custom `S` built from angled horizontal bars (evoking grille
   slats), over a wordmark lockup - `SINTIM` in Archivo Expanded 800,
   `LUXURY RIDES` tracked beneath at 600. Scales to a 16px favicon.
2. **Copy** - written by us, plain and specific, no filler. WhatsApp number,
   email and address clearly marked as placeholders in `README.md`.
3. **Photography** - ~14 stock images (1 hero, 8–10 cars, 7 services, 1–2
   gallery), **downloaded into `assets/img/`** rather than hotlinked, so the
   site is self-contained. Every one listed in the README swap table with its
   intended real-world subject.

**Biggest quality lever:** real fleet photography shot at night with a single
key light. Everything in this design is built to make those photos look
expensive - placeholder frames will prove the layout but not the feel.

---

## 9. Quality floor

- Mobile-first breakpoints at 640 / 900 / 1200px; hero stacks image-below-copy.
- Semantic landmarks, skip link, one `h1` per page, labelled form fields.
- All text passes AA (§3). Touch targets ≥ 44px.
- Works with JS disabled: nav is plain links, search degrades to `cars.html`,
  filters degrade to the full list.
- Page weight target: under 300KB excluding photography.

---

## 10. Build order

1. ~~`styles.css` foundation~~ ✓ - tokens, reset, type scale, layout primitives
2. ~~Header + footer~~ ✓ - shared across all six pages
3. ~~Home hero~~ ✓ - wordmark, sweep animation, search bar
4. ~~Featured fleet + car card~~ ✓
5. ~~Service rows~~ ✓ - hover lift, gold icon box, arrow slide
6. ~~`cars.html`~~ ✓ - filtering, sorting, intent-aware pricing, empty state
7. ~~`services`, `partners`, `about`, `contact`~~ ✓ - all six pages live
8. ~~Logo SVG + favicon~~ ✓ - octagon grille plate with angular "S"
9. Stock photography - ✓ complete. Hero uses Pexels stand-in (`assets/img/hero/hero.jpg`). All 9 fleet photos wired in from `assets/img/fleet/` across `cars.html`, `index.html`, and all 9 car detail pages.
10. ~~Responsive, accessibility and reduced-motion pass~~ ✓ - see the audit
    table in [`README.md`](README.md); 7 real bugs found and fixed
11. ~~Design-quality pass~~ ✓ - `impeccable detect` over all six pages (118
    findings, classified against measured geometry) plus a visual review.
    37 undersized labels raised to 11px, about-page prose pulled back onto the
    120px rail, `::placeholder` fixed from 4.12:1 to 6.53:1, a themed
    `:user-invalid` state added, and `text-wrap: balance` on headings. The 74
    `cramped-padding` hits were false positives; the 7 `gradient-text` hits are
    the hero sweep, which is this design's one committed gradient.

Verified so far: 6 pages × 4 breakpoints (1440/1024/768/390), no horizontal
overflow, no console errors, both fonts on every page, every form control
labelled, every image with an `alt` attribute, WCAG AA contrast on 31
selectors per page (and on `::placeholder`), 67/67 keyboard tab stops showing
a visible focus ring, text resize swept at 150% and 200%, a themed error state
that stays silent until interaction, and `prefers-reduced-motion` fully
honoured.

**Remaining: none** - all build steps complete. Hero uses a Pexels stand-in pending a real Sintim night shot; all fleet photography is wired in.
