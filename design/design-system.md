# Design System — An Trà

> Source of truth: the approved design in `code/frontend/src`. Values live in
> `src/theme.css`; words live in `src/content.json`. Both can be changed by the
> owner in the Studio (words and the four palette colours), so this file names
> a colour by its token and quotes words by content key. Hex values and sentences
> below are what they read today. Changing a value here without changing the
> design is a defect.

Last updated: 2026-12-23

Template: Peach Ledger — a warm cream page, a serif for headings, one peach band, one pale celadon band, rounded photograph tiles, a single black pill button. One mode: light.

How tokens are used: components write Tailwind utilities that name the tokens (`bg-ground`, `text-ink-soft`, `bg-accent`, `border-line`, `font-display`, `max-w-page`). `src/index.css` maps them in `@theme inline`; `src/theme.css` and `src/index.css` are never edited by a story. No raw hex, no arbitrary colour, no palette colour from outside the theme.

## 1. Foundations

### 1.1 Color

Public site (`:root` in `theme.css`):

| Token | Value today | Used for |
|---|---|---|
| `--ground` | `#FEFBF3` | Page background |
| `--surface` | `#FFFFFF` | Cards, header nav pill, form fields, text on `ink` fills |
| `--ink` | `#111110` | Body text, black pill button, the black contact band |
| `--ink-soft` | `#5B5650` | Secondary text, captions, button hover fill |
| `--accent` | `#F5C9B2` | The peach band, day-meter ticks, peach button, dock call button |
| `--accent-ink` | `#111110` | Text on `accent` |
| `--accent-soft` | `#F8DFD0` | Hero's flat tile, card tag, peach button hover |
| `--band` | `#C3D6B9` | The pale celadon band holding the ruled numbered list |
| `--band-ink` | `#111110` | Text on `band` |
| `--spark` | `#F0B73F` | Honey spark icons on the black band only |
| `--danger` | `#B42318` | Delete button, failed field |
| `--danger-ink` | `#FFFFFF` | Text on `danger` |
| `--wash` | 6% `ink` mixed into `surface` | Hover or selected quiet fill |
| `--line` | `#E9E1D2` | Hairline borders and dividers |
| `--field-line` | `#8A8070` | Edge of a form field (utility `border-field`) |
| `--product-ground` / `--product-ground-ink` | `#F4EEE2` / `#5B5650` | Tile and text behind a photograph until it loads |
| `--picture-ground` / `--picture-ink` | `--surface` / `--ink-soft` | Picture placeholder |

The owner-editable palette is four colours: `--ground`, `--ink`, `--accent`, `--accent-ink` (see `design.print` in project memory). Every pairing below must stay readable if they change.

Management area (`[data-dashboard]`): a fixed neutral palette, never restyled by the design and not editable in the Studio. It overrides `--ground #F8FAFC`, `--surface #FFFFFF`, `--ink #0F172A`, `--ink-soft #64748B`, `--accent #2563EB`, `--accent-ink #FFFFFF`, `--line #E2E8F0`, `--field-line #CBD5E1`, `--danger #DC2626`, `--wash #F1F5F9`, `--radius 6px`, `--radius-sm 4px`, and its own shadows. The typeface is not overridden.

#### Contrast audit (computed from the values today)

| Foreground | Background | Ratio | Passes |
|---|---|---|---|
| `--ink` | `--ground` | 18.3:1 | AA |
| `--ink` | `--surface` | 18.9:1 | AA |
| `--ink-soft` | `--ground` | 7.0:1 | AA |
| `--ink-soft` | `--surface` | 7.3:1 | AA |
| `--ink-soft` | `--product-ground` | 6.3:1 | AA |
| `--accent-ink` | `--accent` | 12.5:1 | AA |
| `--accent-ink` | `--accent-soft` | 14.8:1 | AA |
| `--band-ink` | `--band` | 12.3:1 | AA |
| `--surface` | `--ink` (pill, out-of-stock tag, active nav link) | 18.9:1 | AA |
| `--surface` | `--ink-soft` (pill hover) | 7.3:1 | AA |
| `--ground` | `--ink` (black band text) | 18.3:1 | AA |
| `--ground` at 70% | `--ink` (band secondary text) | about 9:1 | AA |
| `--spark` | `--ink` | 10.4:1 | AA |
| `--danger-ink` | `--danger` | 6.6:1 | AA |
| `--field-line` | `--ground` (field edge, UI border) | 3.8:1 | AA, UI ≥ 3:1 |
| Dashboard `--ink-soft` | Dashboard `--surface` | 4.8:1 | AA |
| Dashboard `--accent-ink` | Dashboard `--accent` | 5.2:1 | AA |

### 1.2 Spacing

Base unit 4px. Tailwind's spacing scale is this scale (`p-4` is `--space-4`).

| Token | Value |
|---|---|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-12` | 48px |
| `--space-16` | 64px |

Page frame: `--page` 1200px max width (`max-w-page`), side padding `--gutter` = `clamp(20px, 5.5vw, 72px)`, header height `--header-h` 72px, `--dock-space` = 88px plus the safe-area inset (page foot clearance below 1024px while ContactDock shows).

### 1.3 Typography

- Headings (h1–h3): `--font-display`, Playfair Display, fallback `system-ui, sans-serif`.
- Body: `--font-body`, Inter, fallback `sans-serif`; 16px, line height 1.6, antialiased.
- Numerals in prices, days and figures: `lining-nums tabular-nums`.

| Token | Size | Used for |
|---|---|---|
| `--size-h1` | `clamp(2.5rem, 4.45vw, 4rem)` (64px at 1440) | h1 |
| `--size-h2` | `clamp(2rem, 3.05vw, 2.75rem)` (44px at 1440) | h2, including the black band heading |
| `--size-h3` | 1.5rem (24px) | h3, card name at `sm` and up, card price |
| `--size-statement` | `clamp(1.625rem, 2.5vw, 2.25rem)` | The serif statement in the peach band; a numeral with its currency |
| `--size-numeral` | `clamp(2.5rem, 3.9vw, 3.5rem)` | Numerals of the peach band |
| `--size-figure` | `clamp(1.5rem, 2.2vw, 2rem)` | The three figures under a jar's name: days, size, price |
| `--size-small` | 0.8125rem (13px) | Eyebrow labels, tags, numeral captions |
| body text sizes | `text-sm` 14px, `text-lg` 18px, `text-xl` 20px | Button and secondary text, lead lines, card name below `sm` |

| Token | Value | Used for |
|---|---|---|
| `--weight-display` | 500 | h1–h3 (Tailwind's reset would otherwise make them regular) |
| `--tracking-display` | -0.01em | h1–h3 |
| heading line height | 1.04 (set in base layer; bands set 1.1) | h1–h3 |
| body weight | 400; `font-medium` (500) for buttons, nav links, tags | Running text; labels |
| eyebrow tracking | 0.12em, uppercase | Need label on a card |

Headings balance their wrap (`text-wrap: balance`) and never break inside a word. Heading levels are used in order.

### 1.4 Radius, shadow, motion

| Token | Value | Used for |
|---|---|---|
| `--radius` | 20px | Photograph tiles, cards, bands |
| `--radius-sm` | 12px | Form fields (`rounded-sm`) |
| `--radius-pill` | 999px | Buttons, nav pill, tags, dock buttons (`rounded-full`) |
| `--shadow-sm` | `0 1px 2px rgba(27,25,23,.06)` | Resting raised element |
| `--shadow-md` | `0 8px 24px -12px rgba(27,25,23,.25)` | Popover |
| border | 1px, `--line` by default, `--field-line` on fields | Dividers, nav pill |
| `--duration-fast` / `--duration-base` | 120ms / 220ms | Hover, panel |
| `--ease-out` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Transitions |

Motion level is `lively` (project memory `design.motion`), carried on `<html data-motion>` and driven by `src/motion`; keep `<Motion />` in `App.tsx`. At that level: a card's photograph scales to 1.05 over 0.6s and swaps to its second photograph on hover, numerals count up, and the day meter's ticks fill in sequence when first seen. Colour changes on buttons use `transition-colors`.

### 1.5 Layout and breakpoints

Tailwind default breakpoints; the design's one structural switch is `lg`.

| Name | Min width | Behaviour |
|---|---|---|
| (base) | 0 | One column; full-screen menu behind a toggle; ContactDock fixed lower right |
| `sm` | 640px | Cards two across; card name takes `--size-h3` |
| `lg` | 1024px | Header nav pill and header button show; menu toggle and ContactDock hidden; two-column bands |

Container: `max-w-page` centred, padded by `--gutter`.

Z-index scale (only these):

| Layer | Value |
|---|---|
| Base | auto |
| Header (and the menu that starts under it) | 40 |
| ContactDock | 50 |

## 2. Components

Only the components the public site and the owner's tonic management draw. A component the design draws once has one state, `default`.

### 2.1 Pill (button)

**Purpose** — the template's one button, for every call to action. Not for a form submit that sits inside a dark band (see ContactForm).

**Anatomy** — `[icon?] label [end icon?]`, rendered as a link (`to`, `href`) or a button.

| Variant | Tokens | When to use |
|---|---|---|
| `ink` (default) | `bg-ink text-surface` | Primary action, header "Message us" |
| `peach` | `bg-accent text-accent-ink` | On the black band |
| `line` | 1px `border-ink`, `text-ink` | Secondary |
| `light` | `bg-surface text-ink` | On a coloured band |

Size: 40px high, 20px side padding, 14px medium text, fully round, 8px gap, icons 20px.

| State | Visual change | Tokens |
|---|---|---|
| Default | Filled or outlined as the variant | as above |
| Hover | `ink` → `ink-soft` fill; `peach` → `accent-soft`; `line` fills with `ink`; `light` → `wash` | `transition-colors` |

**Accessibility** — a real `a` or `button`. Hit height is 40px (see Known deviations).

### 2.2 SiteHeader

**Purpose** — the frame on every public page. Exactly `--header-h` tall.

**Anatomy** — wordmark `Logo` (links home, labelled with `site.name`), navigation as a bordered pill (`nav.links`), header Pill (`nav.cta`), and below 1024px a `MenuToggle` that opens a full-screen `MobileMenu` with the links in `font-display text-3xl` and the same Pill.

| State | Visual change | Tokens |
|---|---|---|
| Default (link) | Text on the pill | `text-ink`, 36px high, `rounded-full` |
| Hover (link) | Quiet fill | `bg-wash` |
| Current page | Filled black, `aria-current="page"` | `bg-ink text-surface` |
| Menu open (below `lg`) | Full-screen menu under the header | z-40 layer |

**Accessibility** — nav landmark labelled by `nav.label`; the menu closes on route change and on a link tap.

### 2.3 TonicCard

**Purpose** — one jar in a list: photograph, what it is for, name, days, jar size, price. The whole card is one link to `/tonics/:id`. `large` shows the longer summary instead of the one-line purpose.

**Anatomy** — photograph tile 4:3 (`ProductImage`, second photograph on hover), eyebrow need label (13px, uppercase, `ink-soft`), name (h3), purpose, rule (`border-line`), days with unit and jar size at left, price at right in `font-display --size-h3`.

| State | Visual change | Tokens |
|---|---|---|
| Default | As above | `bg-ground` page, `border-line` rule |
| Hover | Name underlined; photograph scales 1.05 and swaps to the second photograph (lively) | 0.6s `--ease-out` |
| Out of stock | A black pill tag top-left of the photograph reading `card.out`; the card stays on the page and stays a link | `bg-ink text-surface`, 32px high, 13px medium |

### 2.4 DayMeter

**Purpose** — how many days a jar lasts, drawn as a length: one tick a day, a gap every seven, capped at 70. Not for any other quantity.

**Anatomy** — an ordered list, one `li` per week, ticks 8px wide, 32px tall, round, `bg-accent` with an inset `ring-ink/25`. Exposed as one image labelled by the `label` prop.

| State | Visual change | Tokens |
|---|---|---|
| Default | All ticks drawn | `bg-accent` |

On a lively site the ticks fill one after another when the row first reaches 80% in view; the page is whole without it.

### 2.5 Numeral

**Purpose** — a figure set large with a caption, in the peach band. A bare number counts up; a figure written with its currency does not (`count={false}`) and uses `--size-statement` (`small`).

**Anatomy** — top rule `border-ink/40`, figure in `font-display` at `--size-numeral`, no wrapping, caption 13px, max 18 characters wide.

State: `default`.

### 2.6 SpecList

**Purpose** — what a jar is made of and how to take it, as label and value rows. A row with an empty value is not drawn; a list with no rows draws nothing.

**Anatomy** — `dl` in two columns (label min 7rem, value), 14px, each row topped by a `border-line` rule, label `ink-soft`, value `ink`, 12px vertical padding.

State: `default`.

### 2.7 ContactForm

**Purpose** — the message form (name, phone or email, message). What is sent reaches the owner; keep it wherever the site asks people to get in touch. Extra fields can be added through `fields`; `defaults` fills what a visitor already told us.

**Anatomy** — labelled fields (label 14px, `ink-soft`), name, `reply_to`, optional fields, message (4 rows), hidden honeypot `website`, failure line, offline note, submit button (40px, round, send icon).

| Variant | Tokens |
|---|---|
| `light` | Fields `bg-surface text-ink`, button `bg-ink text-surface` |
| `dark` (on the black band) | Fields `bg-ground/10 text-ground`, label `ground/70`, button `bg-accent text-accent-ink` |

Fields: 12px radius, 1px `border-field`, 16px by 12px padding.

| State | Visual change | Tokens |
|---|---|---|
| Idle | Empty fields, submit label `contact.form.send` | |
| Invalid on submit | Submit stops and focus moves to the first invalid field | `focusFirstInvalid` |
| Sending | Button disabled at 60% opacity, label `contact.form.sending` | |
| Sent | Form replaced by a status line with a done icon (`spark` on dark) and `contact.form.sent` | `role="status"` |
| Failed | Message under the fields | `role="alert"` |
| Offline (when sending is not set up) | Extra line `contact.form.offline` | `ink-soft` / `ground/70` |

### 2.8 ContactBand

**Purpose** — the black band that ends the home page and the questions page: two spark icons, h2 `band.heading`, line `band.line`, the phone, Zalo and email links from `contact.*` (each shown only when set), the reply-hours line, and a dark ContactForm, or one peach Pill to `/contact` where the page already has a form (`withForm={false}`).

**Tokens** — `bg-ink text-ground`, `max-w-page`, two columns from `lg`, 64px vertical padding (96px from `lg`).

State: `default`.

### 2.9 ContactDock

**Purpose** — call and Zalo within reach of a thumb. Two 56px round buttons fixed lower right below 1024px, hidden from `lg`. Each shows only when its number is in `contact.phone` / `contact.zalo`; with neither, nothing shows.

**Tokens** — Zalo: `bg-surface text-ink ring-line`; call: `bg-accent text-accent-ink`; both `shadow-lg`; z-50; the gap between them lets taps through. While it shows, the page keeps `--dock-space` clear at its foot.

**Accessibility** — each has an `aria-label` from `contact.dock.call` / `contact.dock.zalo`. Hit area 56px.

State: `default`.

### 2.10 AfterLaunch

**Purpose** — draws a feature that is connected only after launch (for example online payment) in its place, dimmed and unusable.

**Anatomy** — a disabled, inert fieldset at 55% opacity and greyscale holding the children, and a black pill label top right reading `site.soon` ("Coming soon").

State: `default`; nothing inside it can be focused or pressed.

### 2.11 Owner's area: StockCell and the management kit

**Purpose** — the owner signs in and manages the six: change a price, add a tonic with its photograph, mark one out of stock. Pages: sign-in, overview, tonics list, tonic record, questions, shop. It uses the neutral `[data-dashboard]` palette and the `src/components/ui` kit (shadcn/ui: button, badge, table, dialog, sheet, select, input, sidebar and others); those components are not restyled by the design.

**StockCell** — a badge showing the state in words (`state_in` / `state_out` from `pages.admin.tonics`) beside one quiet button (`mark_in` / `mark_out`) that flips it. The same cell is used in the tonics list and on the overview.

| State | Visual change |
|---|---|
| In stock | Badge in the in-stock tone, button offers "mark out" with an alert icon |
| Out of stock | Badge in the out-of-stock tone, button offers "mark in" with a check icon |

## 3. Content and formatting

- Voice: plain, short and specific; one purpose per jar, said once.
- Prices go through `formatPrice` in `src/lib/format.ts`; days use the unit `units.day` / `units.days` (singular for 1); a jar's size comes as written on the record.
- Need labels come from `needLabel`; they print uppercase in 13px with 0.12em tracking.
- Words come from `content.json` by key and are edited by the owner; they are never hardcoded in a component. (The Zalo label inside ContactDock is hardcoded; see below.)
- Failure messages are shown as the server returns them; the offline note explains that the form cannot send yet.

## 4. Known deviations

| Where | Deviation | Why it stands | Follow-up |
|---|---|---|---|
| Pill, nav links, form submit | 40px and 36px tall, below the 44px target | The approved template's button size; the page is mostly read on a phone, where the ContactDock gives 56px targets | Raise on touch if the owner asks |
| `--line` | `#E9E1D2` on `--ground` is about 1.2:1 | Hairline dividers only; it carries no meaning alone | None |
| Dashboard `--field-line` | `#CBD5E1` on white is about 1.5:1, under the 3:1 UI border rule | The management palette is fixed for every project | Raise with TL if the kit is revisited |
| `TonicCard`, `ContactDock`, `Numeral` | Arbitrary values (`tracking-[0.12em]`, `text-[length:var(--size-small)]`, `max-w-[18ch]`) and Tailwind's default `shadow-lg` and `ring-ink/25`, not tokens | They name tokens or are one-off measures; the lint gate does not refuse them | Prefer tokens in new work |
| ContactDock | The word "Zalo" is hardcoded in the button, outside `content.json` | It is a brand name | None |
| Dark ContactForm | Secondary text is `--ground` at 70%, a blend not in the token list | Reads at about 9:1 on `--ink` | None |
| Small text | The 13px `--size-small` for tags and captions | Meets contrast; below the usual 14px floor | None |
| Breakpoints, z-index | Not tokens; Tailwind defaults and two literal layers | The design needs only two | None |

## 5. Change log

| Date | Change | Design PR |
|---|---|---|
| 2026-12-23 | First written from the design awaiting approval | #1 |
