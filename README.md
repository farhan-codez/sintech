# Sintim Luxury Rides - build notes

Static multi-page site. No build step, no dependencies: open `index.html`.

Design rationale lives in [`DESIGN.md`](DESIGN.md).

## Structure

```
index.html        home - hero + search, featured fleet, services, stats, CTA
services.html     7 services, two-column rows, deep-linkable #anchors
cars.html         listing - 9 cars, filters, sort, empty state
partners.html     who we work with + brand wall
about.html        story, principles, stats
contact.html      channels + form
assets/css/styles.css   single stylesheet, sectioned 1–14
assets/js/main.js       sticky header + mobile drawer only
assets/js/cars.js       reads the hero search's query string, filters, sorts
assets/js/contact.js    composes a WhatsApp message from the contact form
assets/svg/mark.svg     logo badge (single colour, uses currentColor)
favicon.svg
```

The hero search bar submits natively (`GET cars.html?…`). With JavaScript
disabled, navigation is plain links and the search still works - the listing
degrades to showing all nine cars.

### How `cars.html` reads the search

| Param | Behaviour |
|---|---|
| `service=rent` (default) | daily rates lead in gold |
| `service=buy` | **sale prices lead in gold**, hire rates demote to muted |
| `service=servicing\|wash\|towing\|chauffeur` | redirects to `services.html#<service>` - those aren't cars |
| `type=sedan\|suv\|coupe\|pickup\|van` | applied to the type filter on load |
| `location`, `date` | carried through in the URL, not yet surfaced in the UI |

### How the contact form sends

A static site has no server to post to. On submit, `contact.js` composes a
`wa.me` link with the fields and opens it in a new tab. With JavaScript
disabled the form falls back to `action="mailto:…"`, which opens the visitor's
mail client. The direct channels (phone, email, WhatsApp) are always visible
and work either way.

## Asset swap table - every placeholder, and what replaces it

| Placeholder | Current value | Replace with |
|---|---|---|
| `assets/img/hero/hero.jpg` | Stock stand-in (see source below) | Night shot of a real Sintim car - single key light, black paint, landscape |
| Fleet photos ×3 (home) | `assets/img/fleet/` — one photo per listed car, wired in | Done |
| Fleet photos (cars page) ×9 | `assets/img/fleet/` — one photo per listed car, wired in | Done |
| Service photos ×7 | n/a — service rows use SVG icons, not photos | n/a |
| WhatsApp number | `+233 24 123 4567` - `wa.me/233241234567` | Real number, in **32** places across the six pages: header + footer on every page, hero, CTAs, contact channels, and 9 per-car `Enquire` links. Search for `233241234567`. |
| Phone | `+233 24 123 4567` | Real number |
| Email | `info@sintimluxuryrides.com` | Real address |
| Location | `Accra, Ghana` | Real street address if they want one shown |
| Opening hours | `Mon–Sat, 8am–7pm` | Real hours |
| Prices | `from $180 / day`, `$120,000` etc. | Real rate card + sale prices |
| Stats strip | `12` years · `40+` cars · `900+` clients | Real figures - **do not ship unverified claims** |
| Social links | `href="#"` (4 icons) | Real profile URLs |
| Car models | 9 cars: S-Class, 7 Series, Range Rover Vogue, GLE, 911, Land Cruiser, V-Class, Ranger, 4 Series | Real current inventory |
| Logo | `assets/svg/mark.svg`, designed here | Swap only if the client supplies a brand mark |

## Current hero image - source and licence

`assets/img/hero/hero.jpg` is a **temporary stand-in** downloaded from Pexels
(free for commercial use, no attribution required):

- https://www.pexels.com/photo/15315618/ - *Lexus car in black and white*

It is here to prove the layout, composition and scrim. It is not the client's
car and should be replaced at build step 9.

**Why this matters:** every treatment in the design - the scrim, the gold
accent, the monochrome display type - assumes night photography with a single
key light. Generic stock does not match that art direction; three rounds of
searching produced nothing suitable. Real fleet photography is the single
largest quality lever on this site and worth asking the client for early.

## Accessibility & responsive audit (step 10) - complete

All six pages, checked programmatically. Every item below passes.

| Check | Result |
|---|---|
| Colour contrast (31 selectors/page) | Passes WCAG AA - no failures on any page |
| Heading order | Single `h1` per page, no level skips |
| Landmarks | `header` / `nav` / `main` / `footer` present; `lang`, title, meta description, viewport all set |
| Skip link | First tab stop; moves focus to `main` (`tabindex="-1"`) |
| Focus visibility | All **67** tab stops across home + contact show the gold ring |
| Form controls | Every `input` / `select` / `textarea` has a label |
| Link text | No "click here" / "read more"; no unnamed links |
| Target size (WCAG 2.5.8) | Nothing under 24×24 - `.link-arrow` given `min-height`, channel links padded |
| Text resize (WCAG 1.4.4) | Swept at 150% and 200% across 6 pages × 3 widths: no overflow, no clipped or off-screen text |
| Reduced motion | `prefers-reduced-motion: reduce` disables the wordmark sweep and all transitions, and unsmooths scroll |
| Keyboard | Mobile drawer: opens with focus moving inside, closes on `Escape` returning focus to the toggle; hidden drawer is removed from the tab order |
| Responsive | 320 - 1920px, no horizontal overflow; header stays a single row at 20 widths |
| Console | Zero errors across every page and breakpoint |

### Bugs the audit found and fixed

1. **Skip link was inert** - `<main>` had no `tabindex="-1"`, so activating it did not move focus.
2. **Hero search had no focus ring** - `outline: none` on the fields overrode the global `:focus-visible`. Restored, plus a gold inset underline via `:focus-within`.
3. **One tab stop showed nothing at all** - the date input's native picker button lives in its shadow tree, where the host's `:focus-visible` never applies. The field now carries its own indicator.
4. **Closed mobile drawer was focusable** - it was only `transform: translateX(100%)`, so keyboard users tabbed into invisible off-screen links. Now `visibility: hidden` when closed (with a transition delay so the slide-out still animates).
5. **Header overflowed at 200% text resize** - 1560px of content in a 1200px box put the WhatsApp button at x=1680. Added `flex-wrap`, plus a gap-tightening band for 1024–1099px so the normal layout stays on one row.
6. **Buttons could not wrap** - `white-space: nowrap` pushed "Chat on WhatsApp" past the viewport at 200%. Now `normal`; verified nothing wraps at normal sizes.
7. **3 links under 24px** - contact channel links were 17px tall and are standalone, not inline text, so the WCAG exception does not apply.

## Design-quality pass (impeccable `detect` + visual review)

Re-ran the bundled detector over all six pages after step 10, then classified
every hit against real measured geometry rather than taking the report at face
value. **118 findings - 81 remaining, all three categories accounted for:**

| Category | Count | Verdict |
|---|---|---|
| `cramped-padding` | 74 | **False positives.** Measured text-to-edge gaps: `.stat` 48px, `.who__row` 36px, `.service__inner` 68px, `.cta` 120px, `.brand-wall` 49px, `.car-card__media` 134px (centred placeholder). The rule reads element boxes, not text. No change made. |
| `undersized-ui-text` | 37 | **Real - fixed.** All 9px/10px functional text raised to the 11px floor. |
| `gradient-text` | 7 | **Intentional.** The hero wordmark sweep - DESIGN.md's single committed gradient, one moment on load. Kept. |

### What the pass changed

1. **37 labels under the 11px floor** - `.brand__sub` (9px), `.search__field label`,
   `.field label`, `.car-card__ph` (10px) all raised to 11px. The detector's floor is
   legibility, not style: 9px tracked caps fail on high-DPI and small viewports.
2. **About-page prose was off the grid** - `.prose { max-width: 64ch }` on the same
   element as `.container`'s `margin-inline: auto`, so the block *centred itself* at
   x=416 while every other section sat on the 120px rail. The measure now lives on
   `.prose p`, leaving the block on the rail. Prose left edge: **416px - 120px**.
3. **`::placeholder` was failing contrast** - the UA default `#757575` on `--carbon`
   measures **4.12:1**, below AA, and belongs to no palette. Now themed to `--muted`
   at **6.53:1**. The step-10 contrast sweep missed it because it sampled declared
   colours, not the pseudo-element.
4. **No error state existed** - the form leaned entirely on unthemed native bubbles.
   Added `--alert` and a `:user-invalid` border (4.85:1 on carbon). `:user-invalid`
   rather than `:invalid` so nothing reads red before the visitor has interacted;
   verified it clears on valid input.
5. **Headings wrapped unbalanced** - `text-wrap: balance` on `h1–h3`. "Come and see
   them" and "Not sure which you need?" now break evenly instead of orphaning a word.

### Verification after the pass

| Suite | Result |
|---|---|
| `detect` | 118 - 81; only false positives + the intentional gradient remain |
| Regression (6 pages × 4 widths + all interactions) | 0 failures, 0 console errors |
| Focus rings | 41 + 26 tab stops, 0 without the gold ring |
| Contrast / structure / target size | No failures |
| Skip link, drawer, reduced motion, 320–1920 sweep | All pass |
| Text resize 150% / 200% | Swept, no overflow |
| Links & assets | 147 links + 51 assets, 0 broken |
| Overflow 320 - 1440px after label resize | No overflow at any width |

## Known gaps

- Per-car `Enquire` links go straight to WhatsApp with a prefilled message.
  When detail pages exist, point the cards there instead.
- `?location=` and `?date=` from the hero search are carried in the URL but not
  yet shown in the UI.
- Partner logos: `partners.html` uses a typographic brand wall of makes we
  carry. Swap in real partner logos if the client supplies them.
- Photography: step 9 - complete. All 9 fleet photos wired into `cars.html`, `index.html`, and all 9 car detail pages from `assets/img/fleet/`. Hero still uses the Pexels stand-in pending a real Sintim night shot.
