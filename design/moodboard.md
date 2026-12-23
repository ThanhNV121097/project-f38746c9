# An Trà — moodboard

The look is not open: the owner chose **Peach Ledger** (design/template.jpg) — cream page, soft serif headings, one peach band, one pale band of a second colour, rounded photograph tiles, a single black pill button. This file says how An Trà's six jars sit inside it.

## What An Trà is, in the template's terms

An Trà is six herbal tonics in glass jars, made in Hanoi. A visitor — usually sent by a friend, on a phone — wants to know, for each jar: what it is for, what is in it, how to take it, how many days it lasts, what it costs, and whether it is in stock today. They order by message; nothing is sold online, so there is no bag and no checkout. The owner signs in to a private area to change a price, add a tonic with a photograph, and mark a jar out of stock.

## Where the template moves, and why

| Token | Template | An Trà | Why |
|---|---|---|---|
| ground, surface, ink, ink-soft, line, accent (peach) | #FEFBF3 #FFFFFF #111110 #5B5650 #E9E1D2 #F5C9B2 | unchanged | Peach is already the colour of ginger and honey, the first jar. |
| second band | periwinkle #B9C4F7 | **celadon #C3D6B9** | Same strength, same job (one pale band holding a ruled list). A cool blue reads as a bank next to tea; a pale celadon reads as the leaf. |
| spark | yellow | **honey #F0B73F**, used only for the small spark icons on the black band | Same role, named after the jar it belongs to. |
| faces | Playfair Display 500 / Inter 400 | unchanged | Playfair carries Vietnamese diacritics, so "An Trà" is set properly. |
| scale | h1 64, h2 44, h3 24, body 16, small 13 | unchanged | The heading stays the largest thing on the screen. |
| shape | radius 20 / 12, pills, 1200 page | unchanged | |

## What the template has that An Trà cannot make

- **Client wordmark row** — An Trà has no clients and fake logos are not allowed. The row holds the five herbs, set as grey serif wordmarks, each linking to its jar.
- **Illustrations and 3D renders in the tile cluster** — replaced by photographs, and one cell is a flat peach-soft tile carrying the line that is printed on every jar.
- **Team portrait** — there is no team section (the owner left "who is behind it" out). No faces appear.
- **Five header links** — the site has four destinations (the six, how to order, delivery, questions) plus the black pill "Message us".

## Sources looked at

- https://fangcha.vn/ — filter chips by need with counts ("Ngủ ngon (1)", "Dưỡng dạ dày (1)"), a card that is picture, small need tag, name, price and one button. Taken: the by-need chips and the need tag on the card. Left behind: ten teas, a quiz, a cart.
- https://luclam.vn/ — alternating plain and pale-green bands, floating call/Zalo/mail/map buttons. Taken: the band rhythm (matches the template's own) and a contact dock. Left behind: the pop-up, credentials, carousel.
- https://mochuongson.vn/san-pham/tra-gung-mat-ong-mach-nha/ — what a ginger-honey jar's own page holds: jar size in ml, 2–3 teaspoons in 200 ml of 70–80 °C water, 12 months unopened, pay on delivery, inspect before accepting, free delivery over a threshold. Taken: the order of facts and the vocabulary of the invented fields.
- https://baymard.com/mcommerce-usability/benchmark/mobile-page-types/product-page and https://baymard.com/mcommerce-usability/benchmark/mobile-page-types/product-list — opened for what a thing's page and a list carry on a phone (the pages are gated, so the text is only their titles).
- https://dribbble.com/search/product-page and https://dribbble.com/search/contact-page — composition: a product shot beside a short table of figures on a tinted ground; a contact page that is a form beside the ways to reach, on a dark panel.

## Motion language (lively)

- **Load moment:** the hero heading's words rise one after another (`SplitHeading`, about 0.75 s); the three hero tiles arrive with the scaffold's section reveal.
- **Reveals:** every `<section>` fades and rises as it enters (the scaffold's `<Motion/>`).
- **Hover answers:** a tonic card tilts under the pointer and swaps to its second photograph; the black pill leans toward the pointer.
- **Numbers:** the three figures in the peach band count up to themselves — all three are worked out from the records, never typed.
- **The one thing nothing else on the site does:** on a tonic's page, the days a jar lasts are drawn as a row of day-ticks — one tick per day — that fill in one after another when the row enters the screen. It is the number the owner's trade does not print, shown as a length.
- Reduced motion, calm and still: everything above stands still and whole.

## THE PAGES NOBODY DREW

`/tonics`
- WHO ARRIVES: someone sent by a friend, choosing a jar by what they need ("I can't sleep"), on a phone; they want the price and the days next to each other.
- THE FIRST SCREEN: the serif heading "The six" at 64 px with one line of intro on the left and, on the right, a peach-soft panel with two counted figures (jars shown, in stock today); under them the pills of needs with counts (All 6, A cold 1, Sleep 1, Digestion 1, Afternoon slump 2, All five 1). Below, the first jar — a large photograph beside its days, size, price and price a day — is already in view at 1440×790.
- THE LOOK: BLACK PILL BUTTON (the active need pill and every "Open" / "Message to order"), TILE CLUSTER translated as one 4/3 photograph tile at radius 20 beside each jar's figures (the six read down one column), PERIWINKLE BAND (celadon) holding a ruled side-by-side table of days, price and price a day, INVERTED PAGE (the black closing band).
- FROM WHAT YOU LOOKED AT: https://fangcha.vn/ (need chips with counts; need tag on the card; price beside the action), https://baymard.com/mcommerce-usability/benchmark/mobile-page-types/product-list (a list card carries enough to choose without opening it), https://dribbble.com/search/product-page (large picture beside figures).

`/tonics/:id`
- WHO ARRIVES: a person who tapped one jar and now decides: is this the one, how long does it last, what does it cost, is it in stock, how do I get it.
- THE FIRST SCREEN: the tonic's name at 64 px with its one plain purpose, three large figures (days, jar size, price), the black pill "Message to order" and its stock state on the left; a large photograph with a second picture to switch to on the right.
- THE LOOK: BLACK PILL BUTTON for the order, INVERTED PAGE (a black band: "How to take it" in white serif with honey sparks), PEACH BAND (a statement and three numerals: days, jar size, price a day), TILE CLUSTER translated as the gallery and the related tiles.
- FROM WHAT YOU LOOKED AT: https://mochuongson.vn/san-pham/tra-gung-mat-ong-mach-nha/ (ingredients, dose with water temperature, shelf life, delivery terms on the jar's own page), https://baymard.com/mcommerce-usability/benchmark/mobile-page-types/product-page (name, price and the one action together above the fold; specifics as a table), https://dribbble.com/search/product-page (the photograph large, figures set big).

`/how-to-order`
- WHO ARRIVES: someone who has chosen and asks "how do I actually get it, what does delivery cost, can I collect?"
- THE FIRST SCREEN: heading "Order by message" at 64 px, a parcel photograph, and the three steps (message us, we confirm stock and the total, it arrives or you collect).
- THE LOOK: PEACH BAND with three numerals (hours to a reply, days to a door in Hanoi, the free-delivery threshold — all from the shop record), PERIWINKLE BAND (celadon) holding the questions as a ruled, numbered list, BLACK PILL BUTTON to the message form.
- FROM WHAT YOU LOOKED AT: https://mochuongson.vn/san-pham/tra-gung-mat-ong-mach-nha/ (delivery in 24 hours, pay on delivery, inspect before accepting, free-delivery threshold), https://fangcha.vn/ (hotline and delivery terms in a strip above the page), https://luclam.vn/ (contact buttons always within reach).

`/contact`
- WHO ARRIVES: a visitor who is ready to write, usually having come from a jar's page with that jar named.
- THE FIRST SCREEN: heading "Message us to order" at 64 px with what to put in a message, and the black panel holding the form (name, phone or email, message) already filled with the jar they came from.
- THE LOOK: INVERTED PAGE (the form panel is black with white serif type and honey sparks), BLACK PILL BUTTON (inverted to a peach pill on the black), PEACH BAND for the reply promise.
- FROM WHAT YOU LOOKED AT: https://dribbble.com/search/contact-page (form on a dark panel beside the ways to reach), https://luclam.vn/ (call, Zalo and mail as always-visible buttons), https://fangcha.vn/ (hotline top right, a Zalo chat button).

The management area (`/admin/*`) is an application, not a page of the site: DashboardLayout, its own neutral palette, ListPage / RecordPage / SettingsPage / OverviewPage from the scaffold.

## COMMITMENTS

1. **Hero** (/, 1440): a Playfair heading at 64 px, top left, with its short paragraph, and one black 40 px pill at the foot of the same column; on the right the TILE CLUSTER — three photograph tiles of different widths at radius 20 in a 2×2 grid, the fourth cell a flat peach-soft tile with the line printed on every jar — bleeding off the right edge of the screen.
2. **Herb wordmark row** under the hero: the five herbs in grey serif, one line, each linking to its jar (in place of client logos).
3. **PEACH BAND** full width in #F5C9B2: a 36 px serif statement left and three counted numerals right (tonics, longest-lasting jar in days, jars in stock today), all computed from the records.
4. **"The six" tiles** on the home page: six radius-20 photograph tiles, 4/3, three across at 1440, each with a serif name, the days, the price right-aligned, and an "Out of stock" pill on any jar that has run out.
5. **Celadon band** (the template's periwinkle, re-tinted): a numbered list 01–06 of needs with thin black rules between rows, each row naming its jar, its days and its price.
6. **INVERTED PAGE** — a black contact band on the home page and a black form panel on /contact: white serif heading, honey-yellow spark icons, the message form inside it.
7. **Black pill buttons**: every call to action is a 40 px full-radius pill in ink with 14 px white text (peach on the black band); the header's navigation is itself a white pill.
8. **Days meter** on a tonic's page (and on each row of the list): one tick per day a jar lasts, filling one after another when it scrolls into view.
9. **Lively motion**: hero heading words rise, hero photographs drift a few percent, the main button leans to the pointer, the band numerals count up, cards tilt and swap to a second photograph.
10. **Out of stock is visible everywhere it matters**: a pill on the card, a line on the jar's page with the next batch date, and the button changes to "Tell me when it is back".
11. **Owner's area**: `/admin/sign-in`, then a table of tonics with a Stock column and an Add form that takes a photograph; every collection (tonics, questions, shop details) has its screen.
