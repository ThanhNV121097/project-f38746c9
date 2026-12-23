# SRS — Site

Module: `site`
Design: [View the approved design](http://localhost:9401)
Design system: `design/design-system.md`

> Covers the public pages of An Trà. The owner's private pages (`/admin/*`) are specified in `docs/admin/SRS.md`; the records, their API and the data layer are in `docs/data/SRS.md`. Until the data module lands the site reads the design's records from `src/data/*.json`; the requirements below are written against the records, not against where they come from.

## 1. Purpose

The public site lets a visitor who arrived from a friend, usually on a phone, see the six jars (ginger and honey, lotus heart, artichoke, chrysanthemum, cinnamon, mixed box), read what each is for, what is in it, how to take it, how many days a jar lasts and what it costs, and then message An Trà to order. Nothing is sold online. Without it the business has no shop window and no way to be reached.

## 2. Actors

| Actor | Who they are | What they may do in this module |
|---|---|---|
| Visitor | Anyone with the address, no sign-in | Read every public page, filter the six, open a jar, open a question, send a message, follow call / Zalo / email links that the owner has filled in |
| Owner | The one person who runs An Trà | Everything a visitor may do; changes the words and colours in the Studio and the records in the private area (other modules) |

## 3. Scope

**In scope** — the function specified below, by its plan title:

- The site as designed

**Out of scope**

- Sign-in, the private area and what the owner edits there — belongs to the `admin` module.
- Storing records, the API, paging, search, pictures upload — belongs to the `data` module.
- Online payment, a cart, a checkout — deliberately not built: the brief says "We do not sell online yet"; the pages say so ("We do not sell online yet. You message us, we confirm, and the jar comes to you.") and an order is a message.
- "Who is behind it" story and customer quotes, a "this is a food, not a medicine" note beside each jar, articles and posts — the owner was offered these and left them out; their absence is not a defect.
- Delivery by carrier API, card or MoMo gateways — AFTER LAUNCH, not built.
- The message inbox — messages reach the owner in Agent Team (through `src/site.ts`), not in the private area; the admin overview says so.

## 4. Functional requirements

### 4.1 The site as designed

**Requirement SITE-001 — Frame on every public page**

*As a* visitor, *I want to* find my way and reach An Trà from any page, *so that* I never need the back button.

Behaviour:

1. Every public page shows the header, the page's content and the footer. The router's last route answers any other address with the "This page is not here" page inside the same frame.
2. The header shows the An Trà wordmark (a link home, labelled "An Trà"), a navigation pill with four links in order — "The six" (`/tonics`), "How to order" (`/how-to-order`), "Delivery" (`/how-to-order#delivery`), "Questions" (`/how-to-order#questions`) — and a button "Message us" (`/contact`). The link of the page the visitor is on is marked as the current page; the two links that point into a section of How to order are never marked.
3. Below 1024px the pill and the header button are hidden and a menu toggle ("Open menu" / "Close menu") opens a full-screen menu holding the same four links and the same "Message us" button. The menu closes when the visitor follows a link or the route changes.
4. The footer shows: the wordmark; the line "Six herbal tonics in glass jars, made in Hanoi."; a column headed "The six" listing every tonic by name, each linking to its page; a column headed "Order" with "How to order", "Delivery" and "Questions"; a column headed "Reach us" holding the phone, Zalo, email, address and hours lines that the owner has filled in (a line with no value is not drawn), then "Send a message" (`/contact`) and "Owner sign-in" (`/admin/sign-in`); and a bottom line "An Trà · Hanoi" followed by the photo credits.
5. Below 1024px, when the owner has given a phone number and/or a Zalo number, two round buttons stay fixed at the lower right: the call button (`tel:`) labelled "Call us" and the Zalo button labelled "Message us on Zalo" (opens `https://zalo.me/<number>`). A button whose number is empty is not drawn; with neither number nothing is drawn. From 1024px the buttons are hidden. The page keeps clear space at its foot so the buttons never cover the last line.
6. "This page is not here": heading "This page is not here", the line "The address may be mistyped, or the page has moved. Everything else is where it was." and a link "Back to the home page" to `/`.

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | A visitor on `/tonics` at 1280px | The page loads | The header shows the four links in the order above, "The six" is marked current, and "Message us" links to `/contact` |
| AC-2 | A visitor on any page at 390px | They tap "Open menu" | A full-screen menu lists the same four links and "Message us"; the toggle now reads "Close menu" |
| AC-3 | The menu is open at 390px | The visitor taps "How to order" | The page changes and the menu is closed |
| AC-4 | The owner has set a phone number and a Zalo number | The home page loads at 390px | Both round buttons are drawn, the call button's link is `tel:` plus the number and the Zalo button's link is `https://zalo.me/` plus the number |
| AC-5 | Neither number is set | The home page loads at 390px | No round button is drawn |
| AC-6 | A number is set | The page loads at 1280px | The round buttons are not visible |
| AC-7 | Any page | The visitor reads the footer | The tonic list shows every tonic by name and each name opens its page |
| AC-8 | The email, address and hours are empty | The visitor reads "Reach us" | Only "Send a message" and "Owner sign-in" are listed under it |
| AC-9 | The visitor types `/nowhere` | The page loads | The header and footer are shown, with the "This page is not here" heading, its line and the "Back to the home page" link |
| AC-10 | Any page | The visitor activates "Owner sign-in" | The browser goes to `/admin/sign-in` |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Not found | An address the site does not have | The "This page is not here" page (AC-9) |
| Permission | — | Not applicable: every public page is open to everyone |
| Other | — | Not applicable: the approved design draws no loading, error or empty variant of the frame |

**Data touched** — reads `contact.phone`, `contact.zalo`, `contact.email`, `contact.address`, `contact.hours` (words kept in `content.json`, edited by the owner in the Studio) and the tonic names and ids.

**Requirement SITE-002 — Home page**

*As a* visitor, *I want to* see within one phone screen what An Trà sells and what each jar is for, *so that* I can pick one quickly.

Behaviour:

1. Hero: h1 "Six jars, each for one plain thing."; the line "Herbal tonics made in Hanoi. Every jar says what is in it, how to take it and how many days it lasts."; a button "See the six" (`/tonics`) and a link "Message us to order" (`/contact`); a cluster of three photographs (a glass jar of honey, a cup of tea, dried herbs, each with its alt text) and a flat tile with the title "Printed on every jar". From 640px the tile also lists "What is in it", "How to take it", "How many days it lasts".
2. Under the hero a strip labelled "In the jars" lists the tonics whose need is not "all" (the five single jars), each by name and linking to its page. The mixed box is not in the strip.
3. A peach band shows the sentence "On every jar we print what is in it, how to take it and how many days it lasts." and three figures worked out from the records, never typed: the number of tonics (caption "tonics, one plain purpose each"), the largest "days" among them (caption "days in the longest-lasting jar") and how many are in stock (caption "in stock today"). The figures count up when first seen.
4. The section "The six" (line "Each one is for something plain. Tap a jar for what is in it and how to take it.") shows a card for every tonic in the owner's order, with "See all six" linking to `/tonics`. A card shows the photograph (a second photograph on hover), the need label, the name, the one-line purpose, the days with its unit ("day" for 1, "days" otherwise), the jar size, and the price. The whole card links to `/tonics/<id>`. A tonic out of stock shows a black tag "Out of stock" on its photograph and stays on the page.
5. The celadon band "Start from what you need" (line "A cold, sleep, digestion or the afternoon slump: pick the line that sounds like your day.") has a "Message us" button and a numbered list, one row per tonic: number (01, 02…), purpose, name (followed by " · Out of stock" when out), days with unit and price. Each row links to the tonic's page.
6. The page ends with the black contact band: h2 "Message us to order.", the line "Tell us which jar and how many. We confirm what is in stock and the total, then send it or keep it for you.", the owner's phone, Zalo and email links (each only when set), the line "We reply within {hours} hours." with the hours from the shop record, and the message form (SITE-006).

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | The six seeded tonics | The home page loads | The h1 reads "Six jars, each for one plain thing." and "See the six" links to `/tonics` |
| AC-2 | Any state | The visitor reads under the hero | The strip "In the jars" lists Ginger and honey, Lotus heart, Artichoke, Chrysanthemum, Cinnamon and not Mixed box |
| AC-3 | The six seeded tonics | The peach band is read | The figures read 6, 35 and 5, with their three captions |
| AC-4 | The owner marks one more jar out of stock | The home page loads again | The "in stock today" figure is one lower and the jar's card carries "Out of stock" |
| AC-5 | The seeded tonics | The "The six" section is read | Six cards appear in the owner's order, each with need, name, purpose, days, jar size and price; the Mixed box card carries "Out of stock" |
| AC-6 | A card for Lotus heart | The visitor taps it | The browser goes to `/tonics/lotus-heart` |
| AC-7 | The seeded tonics | The celadon band is read | Six numbered rows 01–06 appear, each with purpose, name, days and price; the Mixed box row reads "Mixed box · Out of stock" |
| AC-8 | A tonic's `days` is 1 | Its card is read | The unit reads "day", not "days" |
| AC-9 | Shop record `reply_hours` is 24 | The contact band is read | It reads "We reply within 24 hours." |
| AC-10 | The visitor at 390px | The hero is read | The flat tile shows its title but not the three lines |
| AC-11 | The owner changes a tonic's price in the private area | The home page loads again | Every price for that tonic on the page shows the new price |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Empty | No tonics exist | Not applicable: the approved design draws no empty variant of the home page; it is a stakeholder question only if the owner can delete all six, which the data module permits (see §7) |
| Phone, Zalo, email unset | The owner has not filled them in | Those lines are not drawn in the band (SITE-007) |
| Permission | — | Not applicable: public page |

**Data touched** — reads every tonic (name, need, purpose, price, days, stock, jar, image, image_back, position) and the shop record's `reply_hours`.

**Requirement SITE-003 — The six: list, filter and comparison**

*As a* visitor, *I want to* narrow the six by what I need and compare days and price side by side, *so that* I can choose in a couple of minutes.

Behaviour:

1. The page title "The six" (h1), the line "Pick by what you need. Every jar shows its days, its size and its price.", and a pale panel with two figures: the number of jars shown (caption "jars shown", "jar shown" for exactly 1) and how many of those are in stock (caption "in stock today"). The panel is announced politely to screen readers when it changes.
2. A filter group labelled "Filter by need": a button "All" with the total count; one button per need that at least one tonic has (A cold, Sleep, Digestion, Afternoon slump, All five) with the count of tonics for it; and a toggle "In stock now". The buttons show their pressed state. Choosing a need shows only that need; choosing it again clears it; the filters are kept in the address bar so a filtered view can be sent as a link and survives reload. A need that no tonic has is not offered.
3. Below the filters, one row per matching tonic in the owner's order: photograph (second photograph on hover; "Out of stock" tag when out), need label, name (link), purpose, three figures — days, jar size and the price, with the caption under the price giving the price per day and "a day" — a row of day ticks (one per day, a gap every seven, at most 70) labelled "<n> days", a button "What is in it" to the tonic's page, and a button "Message to order" (or "Tell me when it is back" when out of stock) to `/contact?tonic=<id>`.
4. When no tonic matches, the rows are replaced by the line "No jar matches that. Clear the filters to see all six." and a "Clear filters" button that resets every filter.
5. The celadon band "Side by side" (line "The same six, by what a day of each costs. A jar's days are counted from the dose on its label.") holds a table (label "Days, price and price a day of the six jars") with columns Tonic, For (hidden below 640px), Days, Price, A day, one row per tonic regardless of the filters; each row names the tonic as a link and carries "Out of stock" under the name when out. "A day" is the price divided by the days, rounded to the nearest dong; 0 days shows no division by zero.
6. The page ends with the black band with a single "Message us" button to `/contact` (no form).

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | The seeded tonics | `/tonics` loads | h1 "The six", the lede, and six rows appear; the figures read 6 "jars shown" and 5 "in stock today" |
| AC-2 | The seeded tonics | The visitor presses "Sleep" (`need-sleep`) | Only Lotus heart is listed (`tonic-card-lotus-heart`), the figures read 1 "jar shown" and 1 "in stock today", and "Sleep" is pressed |
| AC-3 | "Sleep" is pressed | The visitor presses it again | All six rows return |
| AC-4 | The seeded tonics | The visitor presses "In stock now" | Five rows appear and Mixed box is absent |
| AC-5 | "Afternoon slump" and "In stock now" are pressed | The page is reloaded | The same two filters are still on and the same rows are shown |
| AC-6 | Need "All five" has one tonic | The filter group is read | Buttons read All 6, A cold 1, Sleep 1, Digestion 1, Afternoon slump 2, All five 1 |
| AC-7 | A need with no tonic | The filter group is read | No button for that need |
| AC-8 | "Sleep" and "In stock now" are pressed and the only sleep jar is out of stock | The rows are read | The "No jar matches that. Clear the filters to see all six." line shows; "Clear filters" restores six rows |
| AC-9 | Lotus heart: price 135000, days 16 | Its row is read | It shows 16, "240 ml", the price, and the caption "8.438 ₫ a day" |
| AC-10 | The Mixed box is out of stock | Its row is read | It carries the "Out of stock" tag and its button reads "Tell me when it is back"; the button of an in-stock jar reads "Message to order" |
| AC-11 | The visitor presses "Message to order" on Lotus heart | The page changes | The address is `/contact?tonic=lotus-heart` |
| AC-12 | A filter is on | The comparison table is read | It still lists all six tonics with Days, Price and A day |
| AC-13 | Frontend component test with a mocked tonic record whose `days` is 0 (no path through the product creates one: DATA-003 refuses `days` below 1, so this is a guard against a record changed straight in the database, and is not run against the running site) | The comparison table row is rendered | The "A day" cell shows the formatted zero price and nothing throws |
| AC-14 | The visitor at 390px | The table is read | The "For" column is hidden and the table scrolls inside its own box, not the page |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Empty filter result | No jar matches | The design's empty line and "Clear filters" (AC-8) |
| Permission | — | Not applicable: public page |
| Loading / error | — | Not applicable: the approved design draws neither on this page |

**Data touched** — reads every tonic; filters `need` and `stock`; derives price per day from `price` and `days`.

**Requirement SITE-004 — One tonic page**

*As a* visitor, *I want to* read one jar's purpose, contents, dose, days, size, price and stock, *so that* I can decide and message to order.

Behaviour:

1. A trail "The six / <name>" whose first part links to `/tonics`.
2. First block: need tag, h1 name, the purpose in the display face, the one-line summary, three figures (caption "days a jar lasts" with the days; "in the jar" with the jar size; "a jar" with the price), the day ticks labelled "<n> days", and the two photographs in a gallery (the second is reached by the gallery's own controls).
3. Under the figures: a button "Message to order" to `/contact?tonic=<id>`, or "Tell me when it is back" when the tonic is out of stock; and a status line. In stock: "In stock today". Out of stock: "Out of stock" and, only when the tonic has a next batch date, "· next batch about <date>" with the date written in the site's date format (for 2027-01-08, "08/01/2027").
4. "What is in it" (line "Most first, as printed on the jar.") lists the ingredients one per row in the stored order.
5. "On the jar" lists: Jar, You get, Lasts (days with unit, and the note on the days beneath it when there is one) and A day costs (price per day). A row whose value is empty is not drawn.
6. Three tabs — About (the description, and "Tastes: <taste>" under it when set), Keeping it (the keeping text), Who should not (the not-for text). A tab with no text is left out; with one tab left no tab bar is drawn.
7. A black section "How to take it" (line "As printed on the jar.") with three rows: How much, In what, When, each with the stored value.
8. A peach band reads "One jar of <name> is <price>. It lasts <days> days: about <per day> a day." with the same order button and a link "Delivery and collecting" to `/how-to-order#delivery`.
9. "Next to try": up to three other tonics with the same need, topped up from the others to three where there are enough; no heading and no cards when there is no other tonic.
10. An id that is not a tonic shows the heading "That jar is not here" and a button "The six" back to `/tonics`, inside the frame.

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | `/tonics/lotus-heart` with seeded data | The page loads | h1 "Lotus heart", purpose "For sleeping better", `tonic-days` shows 16, jar "240 ml", price 135.000 ₫ |
| AC-2 | Lotus heart | The ingredients are read | Three rows in order: Lotus heart, Lotus seed, Rock sugar |
| AC-3 | Lotus heart | "On the jar" is read | Rows Jar 240 ml, You get 1 jar, Lasts 16 days with "At one tablespoon a day" beneath, A day costs 8.438 ₫ |
| AC-4 | Lotus heart | "How to take it" is read | How much "One tablespoon, about 15 ml"; In what "A cup of warm water, about 60 °C"; When "An hour before bed" |
| AC-5 | Lotus heart | The tabs are read | Three tabs About, Keeping it, Who should not each show their text; About also shows "Tastes: Green and bitter at first, then sweet" |
| AC-6 | A tonic with an empty `keeping` and an empty `not_for` | Its page loads | Only the About content shows and no tab bar is drawn |
| AC-7 | An in-stock tonic | The status is read | `stock-status` reads "In stock today" and `order-button` reads "Message to order" |
| AC-8 | `/tonics/mixed-box` | The status is read | `stock-status` reads "Out of stock" and "next batch about 08/01/2027"; `order-button` reads "Tell me when it is back" |
| AC-9 | An out-of-stock tonic with no next batch date | The status is read | "Out of stock" shows with no "next batch" text |
| AC-10 | Lotus heart | The peach band is read | It reads "One jar of Lotus heart is 135.000 ₫. It lasts 16 days: about 8.438 ₫ a day." |
| AC-11 | Lotus heart | `order-button` is pressed | The address is `/contact?tonic=lotus-heart` |
| AC-12 | Lotus heart | "Next to try" is read | Up to three other tonics are shown, the first from the same need group where one exists, never Lotus heart itself |
| AC-13 | `/tonics/does-not-exist` | The page loads | "That jar is not here" and the button "The six" show; the button goes to `/tonics` |
| AC-14 | The owner changes Lotus heart's price | The page loads again | The figure, the "On the jar" per-day row and the peach band show the new price |
| AC-15 | The visitor at 390px | The page is read | The order button, the figures and the gallery fit without sideways page scroll |
| AC-16 | Every page of the six | The title is read | Page title and share description come from the tonic's name and summary |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Not found | The id matches no tonic | "That jar is not here" (AC-13) |
| Missing optional text | `days_note`, `taste`, `keeping`, `not_for`, `description`, `image_back` empty | The row, tab or second photograph is left out; no heading over nothing |
| Permission | — | Not applicable: public page |

**Data touched** — reads one tonic's every field except `position`, `_invented` and `updated_at`.

**Requirement SITE-005 — How to order**

*As a* visitor, *I want to* learn how ordering by message works, what delivery costs and how I pay, *so that* I can order with confidence.

Behaviour:

1. Hero: h1 "Order by message.", the line "We do not sell online yet. You message us, we confirm, and the jar comes to you.", a button "Message us" (`/contact`), a button "See the six" (`/tonics`) and a photograph of a packed parcel.
2. "Three steps" (line "No account and no cart. Just a message.") with a numbered list `order-steps` of three steps: 1 "Message us", 2 "We confirm", 3 "It arrives", each with its icon and body text.
3. When the shop record has loaded: a peach band with the sentence "Quick to answer, quick to send." and three figures from the shop record — `reply_hours` ("hours to a reply, at most"), `hanoi_days` ("days to a door in Hanoi") and `free_from` written as a price ("order total, delivered free in Hanoi").
4. "Delivery and collecting" (anchor `#delivery`; line "Where we send, what it costs, and how you pay.") — a list `delivery-table` with four rows: Hanoi ("Our own courier, about <days> days from the day we confirm." with the fee, and "Free from <amount>" beneath it); Elsewhere in Vietnam (the stored text and "Fee in our reply"); Collecting (the stored text and "Free"); Paying (the stored text).
5. "Questions people ask first" (anchor `#questions`; line "If yours is not here, ask us.") with an "Ask us" button to `/contact` and the questions in the owner's order, numbered 01…, each a row that opens to show its answer; the answer is in the page only while its row is open.
6. The page ends with the black band with a single "Message us" button (no form).

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | `/how-to-order` | The page loads | h1 "Order by message." and the line "We do not sell online yet…" show |
| AC-2 | The page | `order-steps` is read | Three numbered steps: Message us, We confirm, It arrives |
| AC-3 | Shop: reply_hours 24, hanoi_days 2, free_from 300000 | The peach band is read | It shows 24, 2 and 300.000 ₫ with their captions |
| AC-4 | Shop: hanoi_days 2, hanoi_fee 25000, free_from 300000 | `delivery-table` is read | Hanoi row reads "about 2 days", 25.000 ₫ and "Free from 300.000 ₫" |
| AC-5 | Seeded shop record | `delivery-table` is read | Elsewhere, Collecting and Paying rows show the three stored texts, with "Fee in our reply" and "Free" in the right-hand cells |
| AC-6 | The owner changes `hanoi_fee` to 30000 | The page loads again | The Hanoi row shows 30.000 ₫ |
| AC-7 | Eight seeded questions | The questions section is read | Eight rows numbered 01–08 in order, none of the answers in the page |
| AC-8 | A question row | The visitor opens it | Its answer appears; closing it removes the answer |
| AC-9 | `/how-to-order#delivery` | The page loads | The delivery section is in view |
| AC-10 | The owner changes a question's text | The page loads again | The row shows the new text |
| AC-11 | The shop record is missing | The page loads | The peach band and the delivery section are not drawn; the rest of the page is |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Shop record absent | No record `an-tra` | Peach band and delivery section are omitted (AC-11) |
| Permission | — | Not applicable: public page |
| Other | — | Not applicable: no error or empty variant is drawn |

**Data touched** — reads the shop record (`reply_hours`, `hanoi_days`, `hanoi_fee`, `free_from`, `elsewhere`, `pickup`, `payment`) and every question (`question`, `answer`, `position`).

**Requirement SITE-006 — Contact page and the message form**

*As a* visitor, *I want to* send An Trà a message with my name, my phone or email and what I want, *so that* I can order a jar.

Behaviour:

1. The Contact page: h1 "Message us to order."; the line "Write which jar and how many. We reply, confirm what is in stock, and send the total."; "What to put in your message" with three items — "Which jar", "How many", "Where it is going"; the owner's phone, Zalo, email, address and hours as links or lines, each only when set, and the list not drawn when none is set.
2. A black panel (`contact-form-panel`) with the reply-hours figure (from the shop record, caption "hours to a reply, at most"), the heading "Your message", and the form. When the address carries `?tonic=<id>` of an existing tonic the panel also shows a chip "About <name> · <price>" and the message box starts with "Hello An Trà, I would like to order one jar of <name>." — or, when that tonic is out of stock, "Hello An Trà, please tell me when <name> is back in stock.". An unknown id shows no chip and an empty message.
3. The form has three labelled fields — "Your name", "Phone or email", "Your message" — and a button "Send message" (`contact-submit`). A hidden spare field exists only for robots and a person never sees it. The same form is on the home page's black band.
4. Submitting with an empty required field sends nothing and moves focus to the first empty field. A valid submit disables the button and relabels it "Sending…"; on success the form is replaced by "Thank you — we have your message and will answer soon."; on a refusal or a network failure the form stays, with the sender's text intact, and the reason is shown under the fields (the server's sentence, else "The message could not be sent. Please try again, or call us.").
5. When the site is not connected to Agent Team's inbox the form says "This form is not connected yet — call or message us instead." under the fields.
6. What is sent: the name, the phone or email, the message, the page it was sent from and the hidden field. The owner reads it in Agent Team; the site stores nothing of it.
7. Under the form panel: a photograph, then "Before you write" with three links: "Delivery and collecting" (`/how-to-order#delivery`), "Questions people ask first" (`/how-to-order#questions`), "All six jars" (`/tonics`).

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | `/contact` | The page loads | h1, lede, the three "What to put in your message" items and the form panel with its three labelled fields show |
| AC-2 | `/contact?tonic=ginger-honey` | The page loads | The chip reads "About Ginger and honey · 95.000 ₫" and the message box holds "Hello An Trà, I would like to order one jar of Ginger and honey." |
| AC-3 | `/contact?tonic=mixed-box` (out of stock) | The page loads | The message box holds "Hello An Trà, please tell me when Mixed box is back in stock." |
| AC-4 | `/contact?tonic=nothing` | The page loads | No chip and an empty message box |
| AC-5 | All three fields empty | The visitor presses "Send message" | Nothing is sent and focus is on "Your name" |
| AC-6 | Name "Lan", reply "lan@example.com", message "One jar of ginger and honey, please." | The visitor presses "Send message" (`contact-submit`) | The button reads "Sending…" and is disabled until the answer, then the band reads "Thank you — we have your message and will answer soon." |
| AC-7 | The same on the home page's black band (`home-contact-band`) | Submitted | The same thank-you replaces the form |
| AC-8 | The message arrived | The owner opens Agent Team | The name, phone or email, message and the page path `/contact` (or `/`) are there |
| AC-9 | The inbox refuses with the sentence "Too many messages" | The visitor submits | The sentence shows under the fields and the typed text is still in the fields |
| AC-10 | No connection to the inbox | The visitor submits | The generic sentence "The message could not be sent. Please try again, or call us." shows |
| AC-11 | The site has no key for the inbox | `/contact` loads | "This form is not connected yet — call or message us instead." shows under the fields |
| AC-12 | A robot fills the hidden field | The form is submitted | The hidden value travels with the message so the receiver can discard it; a person never sees the field |
| AC-13 | Name longer than 100 characters, reply longer than 254, message longer than 2000 | The visitor types | Typing stops at 100, 254 and 2000 characters |
| AC-14 | Shop reply_hours is 24 | `/contact` loads | The panel figure reads 24 with its caption |
| AC-15 | `/contact` | The three "Before you write" links are read | They go to `/how-to-order#delivery`, `/how-to-order#questions` and `/tonics` |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Invalid input | A required field is empty | Submit stops; focus goes to the first empty field (AC-5) |
| Boundary | Field at its maximum length | Accepted at 100 / 254 / 2000; typing past it is not possible (AC-13) |
| Upstream failure | The inbox is down or refuses | The form stays with the text kept and a sentence shown (AC-9, AC-10) |
| Double submit | The visitor presses twice | The button is disabled while sending, so one message goes |
| Permission | — | Not applicable: public form; abuse is limited by the receiver, which owns its own limits |

**Data touched** — what the visitor types: name (text, required, ≤ 100), phone or email (text, required, ≤ 254), message (text, required, ≤ 2000); the sending page's path; the hidden field. Not stored by this site.

**Requirement SITE-007 — A way to call or message**

*As a* visitor, *I want to* call or message An Trà in one tap, *so that* I can order from my phone.

Behaviour:

1. "Message us" is always available: the header button, the home hero link, the black band and every jar's order button lead to the form (SITE-006).
2. The call and Zalo links (the round buttons below 1024px, the black band, the footer, the Contact page) are drawn only for the numbers the owner has entered in the Studio; the email, address and hours likewise. Until then the site gives only the form. The owner's answer to "which route should the order message go to (Zalo, Messenger or a phone number)" is an open question (§7).
3. A call link is `tel:` plus the number's digits with a leading + kept; a Zalo link is `https://zalo.me/` plus the number's digits only, with no "+" (zalo.me opens a chat from the plain number: `0901234567` or `84901234567`); a value with no digits draws nothing. The frontend's `digits()` in `ContactDock.tsx` serves the call links as it is; the four places that build a Zalo link (`ContactDock`, `ContactBand`, `SiteFooter`, `Contact`) strip the "+".

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | Phone "0901 234 567" is set | The black band is read | A link `tel:0901234567` shows the number as written |
| AC-2 | Zalo "+84 901 234 567" is set | The footer is read | A link to `https://zalo.me/84901234567` shows, with no "+", and the number as written is its text |
| AC-5 | Phone "+84 901 234 567" is set | The black band is read | A link `tel:+84901234567` shows (the call link keeps the "+") |
| AC-3 | All five contact values empty | The home page loads | No call, Zalo or email link is on the page; "Message us" and the form are |
| AC-4 | Zalo is "none" (no digits) | The footer is read | No Zalo line is drawn |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Unset contact value | Owner has not entered it | The line is not drawn (AC-3) |
| Permission | — | Not applicable |

**Data touched** — `contact.phone`, `contact.zalo`, `contact.email`, `contact.address`, `contact.hours`, `contact.dock.call`, `contact.dock.zalo` in `content.json` (the owner's words).

## 5. Screens

| Screen | Section in the design | Functions it serves | States that must exist |
|---|---|---|---|
| Frame (header, menu, footer, dock) | Header, footer and dock on every public page | SITE-001, SITE-007 | default; menu open (below 1024px) |
| Home | `/` — hero, herb strip, peach band, The six, celadon list, black contact band | SITE-002, SITE-006, SITE-007 | default |
| The six | `/tonics` — heading and figures, filters, rows, side-by-side table | SITE-003 | default; filtered; no match |
| One tonic | `/tonics/:id` — first block, ingredients, on the jar, tabs, how to take it, peach band, next to try | SITE-004 | default; in stock; out of stock; not found |
| How to order | `/how-to-order` — hero, three steps, peach band, delivery table, questions | SITE-005 | default; a question open |
| Contact | `/contact` — heading, asks, panel with form, help links | SITE-006, SITE-007 | default; form sending; form sent; form failed; form not connected |
| Not found | any other address | SITE-001 | default |

## 6. Non-functional requirements

| Area | Requirement |
|---|---|
| Responsive | Every public page works from 320px wide with no horizontal page scroll (the comparison table scrolls inside its own box) |
| Accessibility | Every form field has a visible label; the filter buttons expose their pressed state; the current page link carries `aria-current="page"`; every photograph has alt text or is hidden from assistive technology when decorative; text contrast ≥ 4.5:1 as audited in the design system |
| Localisation | All copy is English; prices are written in the site locale vi-VN in dong ("135.000 ₫"); dates "08/01/2027" |
| Performance | On the first load the page content waits for its records for at most 1.5 s so nothing moves when they arrive (mechanism in `docs/data/SRS.md`, DATA-005) |
| Privacy | The message form's contents go to Agent Team's inbox and are not kept by the site; the site stores no visitor data |

## 7. Dependencies and assumptions

- **Depends on:** the `data` module for the six, the shop record and the questions; Agent Team's inbox for the message form (`src/site.ts`).
- **Assumption:** the tonics' prices, days, jar sizes, ingredients, doses, keeping and safety lines, the delivery fee and terms, the questions' answers, and the "We reply within 24 hours" figure are placeholders the team made up (marked `_invented` or `_source: assumed`), taken from nothing the owner said. ⚠️ Accepted for the owner: they go live as shown and the owner must replace each with the truth in the private area before sharing the site; the "not for children under 1 year" and "ask your doctor" lines are kept because they are safety lines.
- **Assumption:** the six photographs are stand-ins (`_picture: "stand-in"`); the owner replaces them in the private area.

| Open question | Proposed default | Who decides |
|---|---|---|
| Which route should the order message go to (Zalo, Messenger or phone), and what is the number or link? | Only the form shows until the owner enters a phone and/or a Zalo number in the Studio | Owner |
| What is the real price, days per jar and jar size of each of the six? | The placeholder values stay and are changed in the private area | Owner |
| Where does An Trà deliver and what does it cost; can people collect in Hanoi? | The assumed delivery table stays and is edited in the private area | Owner |
| How long does a jar keep once opened; who should not take it? | The placeholder lines stay and are edited in the private area | Owner |
| What does the home page show if the owner deletes every tonic? | Not defined by the design; the data module allows deletion, so the page draws its headings with no cards. The owner is expected to keep the six | Owner |

## 8. Traceability

| Plan item | Requirement ids | Test cases |
|---|---|---|
| The site as designed | SITE-001, SITE-002, SITE-003, SITE-004, SITE-005, SITE-006, SITE-007 | `test-cases/the-site-as-designed.md` |
