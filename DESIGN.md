# PRITCO inner pages: design system

Scope: About, Services, Operations, Clients, Contact. Home and Orders & Certificates
keep their current design; header and footer stay as they are.

## 0. Brief

- **Subject:** PRITCO (Prioritize General Trading & Contracting), Dubai, since 2010.
  Trading and contracting for energy and construction projects in the UAE, Iraq and
  Saudi Arabia.
- **Audience:** procurement managers and project engineers at EPC contractors
  (Hyundai E&C, Samsung C&T and similar), plus government buyers.
- **Job:** prove that PRITCO is real and works on paper: written orders, a real plant, a
  real fleet, named clients. Then get the visitor to the head office.
- **Source of truth:** the company profile PDF only. No invented numbers, awards or
  clients. Images keep their honesty captions ("not a PRITCO site").
- **Brand constraints:** logo unchanged; navy #0b2553 and red #d91414; Archivo for
  display and IBM Plex Sans for text.

### References probed (Playwright, 4 Dec 2026)

| Site | What we take | What we leave |
|---|---|---|
| Citadel Construction Group (Awwwards nominee) | full-bleed site photography carrying the hero | centered caps over a photo, carousel case studies |
| Council on Vertical Urbanism (GSAP + ScrollTrigger) | one big statement sentence set large, hairline section rules, quiet confidence | acid green accent, Inter |
| Inside the Burj Al Arab (scroll story) | pinned chapters with a progress rail, live "telemetry" panels showing real data while you scroll | sci-fi HUD styling, 60,000 px scroll length |

## 1. Concept

Three candidates, each from a different territory:

| | A. The stamped profile (material and process) | B. The supply route (place) | C. The pipe schedule (formal system) |
|---|---|---|---|
| Idea | Every page is a chapter of the PRITCO company profile, and every claim on it gets stamped as you read | One red line runs from Dubai to every site PRITCO serves and draws itself as you scroll | Every page is typeset like a line on a purchase order: size, grade, quantity, delivery |
| Anchor | PRITCO works only against written orders; the profile is a numbered document; every fleet unit is recorded "BOC Approved: Yes" | Dubai head office; projects in Karbala, Basrah, Jafurah, Mirfa, Al Dhafra, Habshan, Buhasa | the Teega Kapal order: "Pipe, B36.10M, A672 Gr.C65, Size 24" |
| Signature | a red seal presses onto each section as it is read; on Operations, each fleet row is stamped "Yes" | the route draws from Dubai to each site; client names appear at the nodes | headings assemble field by field like a spec line |
| O / F / Fe / P | 4 / 5 / 4 / 2 | 3 / 4 / 4 / 3 | 3 / 3 / 5 / 3 |

**Pick A.** It fits a business whose whole case is "it is on paper and approved", it
yields decisions for layout, motion, type and copy, and it already lives in the
current hero seal. **From B:** the route becomes the Clients signature and the
Operations plant-to-site run. **From C:** data labels use the order-line voice
("Size 24", "10 m³", "DAP to site").

### Concept card

```
Idea:        The website is PRITCO's company profile: numbered chapters, and every claim stamped as you read it.
Metaphor:    an approved document file: chapter tabs, field labels in the margin, a red approval seal, sheets filed into a tray.
Signature:   the Seal. It presses onto each chapter's key fact as it scrolls into view (GSAP press with a 3% ink overshoot)
             and keeps turning slowly at rest. Each page then has one chapter signature (section 5).
Emotion:     first 3 seconds: "this company is serious, documented, and works at scale", in navy and red, never playful.
Motion verb: stamp and file. Things press down (fast in, slight overshoot) and slide into place like sheets filed into a tray.
Screenshot:  the Operations run: a red truck halfway along the 2.9 km line, the distance counter reading "1.4 km", the timer "2:26".
```

## 2. Art direction

### Palette (one committed theme; navy fields mark chapter openings)

| Role | Hex | Use |
|---|---|---|
| ground | #f4f5f9 | paper. Keep the existing faint 56 px navy grid |
| ink | #061533 | deep navy: text on ground, chapter fields, curtain |
| brand | #0b2553 | logo navy: secondary fields, table heads, figures |
| muted | #44464f | secondary text (AA on ground and on white) |
| line | rgb(11 37 83 / 0.12) | hairlines and rules |
| accent | #d91414 | stamp red, rare and meaningful: seal, "Yes", active state, ink flood on buttons |

Red is never a background for body text. Red fills are reserved for the seal, small
stamps and the ink flood on primary buttons, so it always reads as "approved".

### Type

Two families, both already loaded. Archivo becomes the expressive voice through its
**width axis** (62 to 125), loaded with `axes: ['wdth']`:

| Role | Face | Size (fluid) | Tracking / leading |
|---|---|---|---|
| Chapter number | Archivo, wdth 62, weight 800, outline or solid | clamp(7rem, 18vw, 16rem) | -0.04em / 0.8 |
| Display (h1) | Archivo, wdth 112, weight 700 | clamp(2.75rem, 6.2vw, 5.75rem) | -0.035em / 0.98 |
| Statement | Archivo, wdth 100, weight 500 | clamp(1.75rem, 3.4vw, 3rem) | -0.02em / 1.15 |
| h2 | Archivo, wdth 108, weight 650 | clamp(2rem, 3.8vw, 3.25rem) | -0.03em / 1.04 |
| Figures | Archivo, wdth 75, weight 700, tabular | clamp(2.5rem, 5vw, 4.5rem) | -0.02em / 0.9 |
| Body | IBM Plex Sans 400 | 17 px (16 on phone) | 0 / 1.6 |
| Margin labels / meta | IBM Plex Sans 500, sentence case | 13 to 14 px | 0.01em |

No tracked uppercase eyebrows. A section's label sits in the **left margin column** as
a document field ("Chapter 06", "Issued Dubai", "Ref. PO No. 0200") and carries real
information, never decoration.

### Grid and rhythm

- 12 columns, 24 px gutter, max 1440 px, side margins 20 / 32 / 48 px.
- **Asymmetric document grid:** cols 1 to 3 are the margin (field labels, chapter number,
  sticky references); cols 4 to 12 hold the content. Display type may break out to col 1.
- Section rhythm varies on purpose: chapter openers are full-viewport navy fields,
  working sections are paper with 96 to 160 px padding, and data sections are dense.
- Phone (390 px): the margin column becomes a single label line above the content.
  Chapter numerals scale down but stay the first thing seen.

### Shape

One rule: **4 px radius** on everything rectangular (sheets, buttons, photos). Circles
only for the seal and route nodes. Replaces the soft 14 px cards on these pages.

### Motion language

- Engine: **Lenis** smooth scroll on GSAP's ticker; **ScrollTrigger** for every
  scroll effect; **SplitText** for display lines. One clock; no scroll listeners or rAF.
- Eases: `press` = `back.out(1.6)` at 0.45 s (stamps); `file` = `expo.out` at 0.9 s
  (sheets and lines); scrub sections use `none`.
- Big things are slower than small ones (sheet 0.9 s, label 0.5 s); stagger 40 ms.
- **Hover treatments (one per role):**
  - primary buttons: a red ink flood rising from the bottom, with the label rolling up
    inside a clipped line;
  - text links in lists and indexes: the label rolls up, the arrow travels;
  - inline body links: underline at rest, which thickens on hover;
  - utility links: colour only.
- **Idle:** the seal ring turns (48 s per turn); the Operations truck idles at the plant;
  all of it pauses off screen.
- **Page transition:** a navy curtain with the seal. On leave the curtain rises from the
  bottom and the seal presses in the middle; on enter it wipes up off the page (0.7 s
  total). Implemented in `template.tsx`; skipped under reduced motion.
- **Reduced motion:** no Lenis, no pin or scrub, no curtain, the seal static, all
  content visible from the start.

## 3. Shared components

- `ChapterOpener`: the hero of every inner page.
- `Seal`: an SVG with `press()` and `idle()` driven by GSAP.
- `MarginSection`: the margin label plus the content grid.
- `IndexRow`: an index row with the text roll.
- `InkButton`: the primary button with the ink flood.
- `NextChapter`: a full-width band; hovering floods it red and the seal presses.
- `SmoothScroll`: a client provider (Lenis plus the GSAP ticker plus ScrollTrigger refresh).
- `usePage()`: wraps `useGSAP` with scope, so every effect is reverted on navigation.

### Chapter opener (all pages)

```
| Home > About                                  PRITCO company profile, chapter 01 |  ← ruled header line
|                                                                                  |
| 01                                                                    ╭─seal─╮  |  ← condensed numeral, cols 1-5, 16rem
|                                                                       ╰──────╯  |
| Trading and contracting,                                                         |  ← expanded display, cols 1-10
| order by order.                                                                  |
|                         ┌──────────────── full-bleed image strip ───────────────┐|
| lead (cols 1-5)         │ photo, clip-path opens left to right on load   caption│|  ← cols 6-12, bleeds right
|                         └───────────────────────────────────────────────────────┘|
| ── key facts: 4 figures in wdth-75 type, counters tick on load ──────────────────|
```
Load choreography (≤1.4 s): rule draws → numeral rises → title lines file in (SplitText
lines, 60 ms stagger) → image clip opens → seal presses → figures tick.

## 4. Pages: composition plan (a different layout family for each section)

### About (chapters 01 to 02)

```
A1 opener ............................................. as above
A2 Statement      | margin: "Who we are"  | one sentence set huge across cols 4-12:
                  |                       | "Supply has to match the specification, arrive on the agreed
                  |                       |  date, and come with the paperwork." (from PDF), lines settle on scroll
A3 Three markets  | margin: "Where"       | 3 horizontal bands, not cards: Iraq / UAE / Defence,
                  |                       | each band = big place name (expanded) + one line + index arrow link
A4 SIGNATURE: the approval chain (pinned, 4 steps)
   | sticky left: step counter 1/4 and a progress rail   | right: four sheets stacked like a tray;
   |                                                     | scrolling files each sheet up and the seal
   |                                                     | stamps it "Quotation", "Order", "Delivered", "Documents"
A5 Chairman (navy field) | huge red quote mark | message in statement type, SplitText line reveal | signature: Mr. Hassan
A6 What PRITCO does not do | red rule in the margin | the PDF paragraph as one plain statement sheet, no effect
A7 Company facts  | margin: "Registration, ref. TRN 100290256500003" | ledger table, rows file in
A8 Next chapter band → 04 Services
```

### Services (chapters 04 to 05)

```
S1 opener (image: tank roof assembly)
S2 Order terms strip | four terms set as an order line: "Specification / Delivery point and date / Inspection on arrival / Payment terms"
S3 SIGNATURE: the service register
   | sticky margin: one giant code letter (wdth 62, 14rem) that flips A→B→E→F→G→H→I→J as each row passes
   | content: 8 register rows: title (expanded h3), summary, services as an order-line list
S4 Material supply | split 7/5: warehouse visual bleeding left, text right; then pipe and port as two offset sheets
S5 Tank construction | masonry strip of 9 photos with a pinned horizontal drift (desktop only); grid on phone
S6 Defence (navy field) | radar photo full-bleed behind a scrim | 4 categories as a 2x2 ledger, not cards
S7 Next chapter → 06 Operations
```

### Operations (chapters 06 to 07)

```
O1 opener (image: branded batching plant visual)
O2 SIGNATURE: the 2.9 km run (pinned, scrubbed)
   | full-width navy field: route line from "PRITCO batch plant" to "Project site"
   | scroll drives the truck along the line; live panel shows distance 0.0 → 2.9 km and time 0:00 → 4:59
   | (honest: the PDF states 2.9 km and under five minutes; the timer stops under 5:00)
   | below the line: the three paragraphs from the PDF appear at 0%, 50% and 100% of the run
O3 Plant facts | margin: "ELKON, PLC/SCADA" | 4 facts as a definition ledger beside 2 photos
O4 Fleet register | totals 24 / 6 / 16 / 2 tick up | 3 tables; as each row enters, its "Yes" is stamped in red (40 ms stagger)
O5 Closing line (statement type): "production at the plant, pumping up to a 62 m boom reach..."
O6 Next chapter → 08 Clients
```

### Clients (chapters 08 to 09)

```
C1 opener (image: refinery)
C2 SIGNATURE: the supply route (pinned)
   | left 7 cols: schematic SVG of the Gulf with nodes (Dubai HQ, Basrah, Karbala, Jafurah, Mirfa,
   |   Al Dhafra, Habshan, Buhasa). Labelled "Schematic, not to scale".
   | right 5 cols: country panel. Scroll moves Iraq → Saudi Arabia → UAE; the red route draws from
   |   Dubai to that country's nodes, and its clients file into the panel with PO references stamped
   | phone: no pin; the map sits on top, and three country sections stack below it with the routes drawn per section
C3 Order evidence | Teega Kapal and the Ministry of Defense as two ledger entries
C4 Client logos | 14 logos on a ruled 7x2 sheet; hover lifts a logo to full colour (greyscale at rest), note on Samsung
C5 Next chapter → 12 Contact
```

### Contact (chapter 12)

```
K1 opener, compact (image: Dubai Marina at night)
K2 SIGNATURE: the address label
   | the head office address set as a large waybill label (expanded type, ruled fields:
   |   To / Office AF11, First Floor, Block 1-A / Samari Retail / Ras Al Khor Industrial Area 3 / Dubai, UAE)
   | the seal stamps "Head office" onto the label when it enters
   | right: phone, email and website as huge index rows (text roll); "Copy" buttons confirm with a small stamp "Copied"
K3 Identification ledger + other contacts (two columns)
K4 Other locations: 8 names set as one running line in statement type ("Turkey, Iraq, Saudi Arabia, ...")
```

## 5. Signature per page (summary)

| Page | Signature | Driver |
|---|---|---|
| All | Seal presses on load and on key facts; it turns at rest | GSAP timeline + ticker |
| About | the approval chain: four order sheets filed and stamped | pinned ScrollTrigger, scrub |
| Services | the giant code letter flips as the register scrolls | ScrollTrigger per row |
| Operations | the 2.9 km run with live distance and time | pinned scrub (one progress value → truck, counters, text) |
| Clients | the supply route draws from Dubai to each country | pinned scrub (progress → country index) |
| Contact | the address label gets stamped "Head office" | one ScrollTrigger + seal press |

## 6. Genericness test (what I changed)

- First draft used rounded cards with soft shadows (the current site and the SaaS default).
  Changed to ruled sheets and ledgers with a 4 px radius.
- First draft had tracked caps eyebrows above every heading. Changed to field labels in a
  margin column that carry real data.
- First draft used a horizontal gallery as the Services idea. Demoted to a secondary
  effect; the code-letter register is the signature.
- A map is a generic Clients idea. It's kept only because the anchor is real (named
  sites in three countries) and drawn as a schematic from one origin (Dubai), not a
  world map with pins.

## 7. QA plan

- Production build, then `next start`; screenshot every page at 1440 and 390 with Playwright.
- Screenshots and logs go to `.shots/` and `.playwright-mcp/`, both git-ignored, and are
  deleted after QA.
- Checks: no overflow at 390; reduced motion shows everything; keyboard focus visible;
  axe has no serious issues; CLS < 0.05.
- `/jury` scores each pass with a fresh critic. Iterate until every category is ≥ 8.5.
