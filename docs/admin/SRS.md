# SRS — Admin

Module: `admin`
Design: [View the approved design](http://localhost:9401)
Design system: `design/design-system.md`

> The owner's private area: sign-in, session and the five screens behind it. The records it edits and the API it calls are in `docs/data/SRS.md`; the public pages are in `docs/site/SRS.md`.

## 1. Purpose

The owner of An Trà signs in to a private area and manages the six tonics herself: change a price, add a tonic with its photograph, mark a jar out of stock when a batch runs out, and edit the questions and the delivery details the site shows. Without a real sign-in anyone could change the prices of a shop window that has no other way to be corrected.

## 2. Actors

| Actor | Who they are | What they may do in this module |
|---|---|---|
| Visitor | Not signed in | Open the sign-in page; every other `/admin` page sends them to it; every write is refused |
| Owner | The one person whose email and password are set in the deployment | Everything in the area: see the overview, list, search, filter, add, edit, delete tonics and questions, edit shop details, mark stock, upload a picture, sign out |

There is one owner and no role choice.

## 3. Scope

**In scope** — the function specified below, by its plan title:

- Owner sign-in and session for the management area

**Out of scope**

- Records, API and uploads — belongs to the `data` module (this module uses them).
- Reading customers' messages — they arrive in Agent Team's inbox, not here; the overview says so.
- More than one account, a role choice, password reset, "remember me", changing the password in the area — deliberately not built: one owner; the password is changed in the deployment's settings.
- Orders, payments, customers — deliberately not built: nothing is sold online.

## 4. Functional requirements

### 4.1 Owner sign-in and session for the management area

**Requirement ADMIN-001 — Sign in**

*As the* owner, *I want to* sign in with my email and password, *so that* I can manage the six.

Behaviour:

1. `/admin/sign-in` has two halves. The dark half shows the An Trà wordmark (a link to `/`), a spark mark, the heading "Owner sign-in", the line "Change a price, add a tonic, mark a jar out of stock.", a list of three tasks — "Change a price", "Add a tonic with its photograph", "Mark a jar out of stock" — and a link "Back to the site" to `/`. The other half holds the form: a field "Email", a password field "Password" and a button "Sign in", and under the button the note "This area is for the owner of An Trà.". There is no role choice.
2. Submitting with an empty email shows "An email address is needed" under the Email field and sends nothing. Pressing Enter in either field submits.
3. The email and password are sent to the server, which compares the email (ignoring case and surrounding spaces) with `ADMIN_EMAIL` and the password with `ADMIN_PASSWORD` in constant time (or against a hash of it). On a match the server starts a session and answers with a cookie that is HttpOnly and SameSite (and Secure when the site is served over https); the browser goes to `/admin`.
4. On a mismatch — wrong email, wrong password, or an empty password — the server answers 401 with one generic sentence, "Email or password is not right.", that does not say which was wrong; the sentence shows in the same place the form shows its email error, the password field is cleared and no session starts.
5. Sign-in attempts are limited: after 5 failed attempts from one client address within 15 minutes (the address is the first entry of the `X-Forwarded-For` header the edge sets, which replaces any value the browser sent, and the connection's own address when the header is absent; counting the proxy's address would lock every visitor out together), further attempts answer 429 with the sentence "Too many attempts. Try again in a few minutes." for the rest of the window, even with the right password. A successful sign-in does not count as a failed attempt.
6. When `ADMIN_EMAIL` or `ADMIN_PASSWORD` is not set, no sign-in succeeds (every attempt answers the generic 401).
7. The email and password are read from the environment only; they are never in the repository, in a response, in a log line or in the browser's storage.
8. A visitor who already has a session and opens the sign-in page sees under the form "Signed in as <email>." with a button "Continue" that goes to `/admin`.

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | `/admin/sign-in` with no session | The page loads | The heading, line, three tasks, "Back to the site" link, Email and Password fields, "Sign in" button and the note are shown, and there is no role choice |
| AC-2 | The right email and password | "Sign in" is pressed | The browser goes to `/admin` and the response carries a cookie marked HttpOnly and SameSite |
| AC-3 | The right password with the email typed in capitals and surrounded by spaces | "Sign in" is pressed | The owner is signed in |
| AC-4 | The right email, a wrong password | "Sign in" is pressed | 401, "Email or password is not right." shows under the Email field, the password field is empty, no cookie is set |
| AC-5 | A wrong email, the right password | "Sign in" is pressed | The same 401 and the same sentence as AC-4 |
| AC-6 | The email field empty | "Sign in" is pressed | "An email address is needed" shows and no request is sent |
| AC-7 | Focus in the password field | Enter is pressed | The form is submitted |
| AC-8 | Five wrong attempts from one address within 15 minutes | A sixth attempt, with the right password | 429 "Too many attempts. Try again in a few minutes." and no session |
| AC-9 | Four wrong attempts then the right password | "Sign in" is pressed | The owner is signed in |
| AC-10 | `ADMIN_PASSWORD` is not set | Any sign-in is attempted | 401 generic; no session |
| AC-11 | The repository and the page source | Searched for the owner's email and password | Neither is found in any file, response body, log or local storage |
| AC-12 | The owner has a session | `/admin/sign-in` loads | "Signed in as <email>." and "Continue" show; "Continue" goes to `/admin` |
| AC-13 | The page | "Back to the site" and the wordmark are pressed | Each goes to `/` |
| AC-14 | Five wrong attempts sent with `X-Forwarded-For: 203.0.113.5`, all through the same proxy | A sign-in with the right password is sent with `X-Forwarded-For: 203.0.113.9` | The owner is signed in (the limit counts the forwarded client, not the proxy); the same right password with `203.0.113.5` answers 429 |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Invalid input | Empty email | Inline "An email address is needed" (AC-6) |
| Wrong credentials | Email or password wrong | Generic 401 sentence (AC-4, AC-5) |
| Rate limit | Over 5 failures in 15 minutes | 429 sentence (AC-8) |
| Upstream failure | The server cannot be reached | The form stays with its fields; the email error line shows the sentence "The sign-in could not be reached. Try again." (the line the form already has for an error); no session starts |
| Permission | — | Not applicable: this page is the way in |

**Data touched** — email (text, required), password (text, required, never stored or shown), the session cookie.

**Requirement ADMIN-002 — Session, gate and sign-out**

*As the* owner, *I want* the private area to open only for me and to end when I sign out, *so that* nobody else can change my prices.

Behaviour:

1. The session lasts 7 days from sign-in and ends sooner when the owner signs out. `GET /v1/auth/session` answers the owner's email and name with 200 when the cookie holds a live session, else 401. The name is the part of the email before the "@", capitalised.
2. `useSession`, `signIn` and `signOut` keep their three names; the page code does not change. `useSession` reads the server's answer, not browser storage; nothing in `localStorage` makes anyone signed in.
3. Every page of the area — `/admin`, `/admin/tonics`, `/admin/tonics/:id`, `/admin/questions`, `/admin/shop` — sits behind the gate. Without a session the visitor is sent to `/admin/sign-in` (replacing the history entry, so Back does not return to the gate). While the check is pending none of the area's content is shown.
4. The area's left menu footer shows the owner's initial, name and email and a button labelled "Sign out". Pressing it calls `POST /v1/auth/sign-out`, which ends the session at the server and clears the cookie; the gate then sends the visitor to `/admin/sign-in`. Pressing Back afterwards does not show the area.
5. When any request of the area answers 401 (the session has run out or was ended in another tab), the session is treated as ended and the gate sends the owner to `/admin/sign-in`.
6. Every write of the `data` module answers 401 without a live session, whatever the browser sends.
7. The public site, the six-tonic pages and the message form need no session.

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | No session | Each of `/admin`, `/admin/tonics`, `/admin/tonics/lotus-heart`, `/admin/questions`, `/admin/shop` is opened | The browser ends on `/admin/sign-in` and none of the area's content showed |
| AC-2 | No session | `PUT /v1/tonics/lotus-heart` is sent with a valid body | 401; the price is unchanged |
| AC-3 | The owner signed in | `/admin` is opened and then the page reloaded | The overview shows without going to sign-in |
| AC-4 | The owner signed in | `GET /v1/auth/session` | 200 with the email and the name |
| AC-5 | No session | `GET /v1/auth/session` | 401 |
| AC-6 | The owner signed in | The owner presses "Sign out" | The browser goes to `/admin/sign-in`, `GET /v1/auth/session` answers 401 and the old cookie value no longer works for a write |
| AC-7 | The owner just signed out | The browser's Back button is pressed | The area's content is not shown; the sign-in page is |
| AC-8 | The owner signed in on this device | `localStorage` is searched | It holds no session and no password |
| AC-9 | A session 7 days and 1 minute old | `/admin` is opened | The visitor ends on `/admin/sign-in` |
| AC-10 | The session ends while an edit form is open | The owner presses "Save changes" | The write is refused with 401 and the owner is sent to `/admin/sign-in` |
| AC-11 | The sidebar | It is read when signed in | The initial, the name, the email and the "Sign out" button show |
| AC-12 | No session | `/`, `/tonics`, `/tonics/lotus-heart`, `/contact` are opened and a message is sent | All work without a sign-in |
| AC-13 | The session check is slow | `/admin` is opened | The area's content does not flash before the redirect |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Not permitted | No or expired session | Redirect to sign-in (AC-1, AC-9); writes 401 (AC-2) |
| Session ended in another tab | Cookie cleared elsewhere | The next request answers 401 and the area sends the owner to sign-in (AC-10) |
| Upstream failure | The session check cannot be reached | Treated as not signed in; the visitor goes to sign-in, where the form's own sentence shows if the owner tries |
| Concurrent sessions | The owner signs in on two devices | Both are live; signing out on one does not end the other |

**Data touched** — the session (owner's email, name, start time, end time), kept by the server; never the password.

**Requirement ADMIN-003 — Overview**

*As the* owner, *I want to* see at a glance how many tonics are in stock and which ran out, *so that* I know what needs me today.

Behaviour:

1. `/admin` has the title "Overview", the line "Look after the six here: mark a jar out of stock when a batch runs out, change a price, or add a new tonic.", and four figures, each a link: "Tonics" (the total, to `/admin/tonics`), "In stock" (to `/admin/tonics?stock=in_stock`), "Out of stock" (to `/admin/tonics?stock=out_of_stock`) and "Questions on the site" (the number of questions, to `/admin/questions`). The figures are counted from the stored records.
2. A panel "Your jars" (note "Tap the button when a batch runs out. The jar stays on the site, marked out of stock.") lists every tonic: a small photograph, the name (a link to its record), the price and, only for a jar out of stock that has a next batch date, " · Next batch <date>"; and the stock cell: a badge "In stock" or "Out of stock" and one button "Mark out of stock" or "Mark back in stock".
3. Under the list a link "All tonics" goes to `/admin/tonics`. With no tonic the panel shows "No tonics yet" and "Add the first one with its photograph.".
4. A notice reads "Messages sent from the site's form arrive in Agent Team, not here."
5. The left menu lists Overview, Tonics, Questions, Shop details and, in a second group, "View the site" (to `/`); the current page is marked.

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | The seeded records, the owner signed in | `/admin` loads | Tonics 6, In stock 5, Out of stock 1, Questions on the site 8 |
| AC-2 | The same | "Your jars" is read | Six jars with photograph, name, price; the Mixed box shows "Out of stock", "Mark back in stock" and "Next batch 08/01/2027" |
| AC-3 | Lotus heart in stock | The owner presses "Mark out of stock" (`stock-toggle-lotus-heart`) | The badge reads "Out of stock", the button "Mark back in stock", the figures read In stock 4, Out of stock 2, and `/tonics/lotus-heart` on the public site shows "Out of stock" |
| AC-4 | Lotus heart out of stock | The owner presses "Mark back in stock" | The badge and figures revert and the public page shows "In stock today" |
| AC-5 | No tonics | `/admin` loads | The panel shows "No tonics yet" and "Add the first one with its photograph." |
| AC-6 | Any state | The "Out of stock" figure is pressed | The browser goes to `/admin/tonics?stock=out_of_stock` |
| AC-7 | Any state | The notice is read | It states that messages arrive in Agent Team, not here |
| AC-8 | Any state | The menu is read | The five entries and the "View the site" link show; "Overview" is marked current |
| AC-9 | A tonic's name is pressed | The page changes | `/admin/tonics/<id>` opens |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Empty | No tonics | "No tonics yet" (AC-5) |
| Not permitted | No session | Redirect to sign-in (ADMIN-002) |
| Failed stock change | The write is refused or cannot be reached | The badge and button keep the stored state, since the screens read the database again only after a successful write; the design draws no failure message for this button, so none is added (see §7) |

**Data touched** — reads every tonic (name, image, price, stock, next_batch_date) and the number of questions; writes `stock`.

**Requirement ADMIN-004 — Tonics list**

*As the* owner, *I want to* find, add and remove tonics and flip their stock from one list, *so that* I never need to open a record for the common jobs.

Behaviour:

1. `/admin/tonics`, titled "Tonics", has the hint "Tap Mark out of stock when a batch runs out. The jar stays on the site, marked out of stock. Open a tonic to change its price, days or photograph." and a button "Add".
2. The search box ("Search tonics") and two filters, "Stock" (In stock, Out of stock) and "For" (A cold, Sleep, Digestion, Afternoon slump, All five), narrow the table. They are kept in the address bar, so `/admin/tonics?stock=out_of_stock` opens filtered; search and filters are answered by the database over all tonics, not over the page shown. A "Clear filters" action shows while any filter is on.
3. The table has columns photograph, Name, What it is for, Price, Days a jar lasts, Stock (the stock cell of ADMIN-003), 20 rows a page with page numbers, sortable by column, and the tonic changed last first when no sort is chosen. A row opens its record. A row menu has "Edit" and "Delete".
4. "Add" opens a dialog "Add to tonics" with the tonic's fields (the schema's: name, photograph, what it is for, purpose, one line for the card, price, days, note on the days, stock, next batch ready, jar size, what you get, what is in it, how much, in what, when, how long it keeps, who should not take it, how it tastes, about this tonic, second photograph). "Cancel" closes it; "Add" saves. A required field left empty shows "<Label> is needed" and nothing is saved; a text beyond its limit shows "<Label> is at most <n> characters" (typing stops at the limit). The photograph control uploads the chosen file and keeps its address in the field (DATA-004).
5. "Edit" opens the same dialog with the values (title "Edit <name>", line "Changes show on the site as soon as they are saved.") and "Save changes". "Delete" asks "Delete <name>?" and removes only on confirm. A refused write shows a notice "It was not saved (<reason>). Nothing was changed; try again." and nothing changes.
6. With no match the table shows "Nothing matches those filters" and "Clear a filter to see more." with a "Clear filters" button; with no tonics at all "Nothing here yet" with the "Add" button.
7. A tonic added here appears at the end of the public list ("The six" and the home page) and counts in the overview, with no further step.

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | The seeded records | `/admin/tonics` loads | Six rows with photograph, name, need badge ("What it is for"), price, days a jar lasts and stock cell; the hint under the title is shown |
| AC-2 | The same | "Out of stock" is chosen in "Stock" | One row (Mixed box) and the address holds `stock=out_of_stock` |
| AC-3 | 25 tonics exist | The owner types a name that is on page 2 into "Search tonics" | That tonic is found (the search ran over all 25) |
| AC-4 | A filter is on | "Clear filters" is pressed | All rows return and the filter is cleared |
| AC-5 | Lotus heart in stock | `stock-toggle-lotus-heart` is pressed | The row shows "Out of stock" and the public tonics page shows the "Out of stock" tag on Lotus heart |
| AC-6 | "Add" pressed | A name, a chosen photograph file, need "Sleep", purpose, price 120000, days 14, stock "In stock" are entered and "Add" pressed | The dialog closes, the new tonic is the first row (changed last), it is stored with the uploaded picture's address, and it shows at the end of `/tonics` and on the home page |
| AC-7 | "Add" pressed | Only a name is entered and "Add" is pressed | "Photograph is needed", "What it is for is needed", "Its one plain purpose is needed", "Price is needed", "Days a jar lasts is needed" and "Stock is needed" show; nothing is saved |
| AC-8 | The Name field | 61 characters are typed | Typing stops at 60 |
| AC-9 | "Edit" on Cinnamon | The price is changed to 105000 and "Save changes" pressed | The row shows 105.000 ₫ and the public pages show the new price |
| AC-10 | "Delete" on a tonic | The question is confirmed | The tonic is gone from the table, the public pages and the overview count |
| AC-11 | "Delete" on a tonic | The question is cancelled | Nothing is removed |
| AC-12 | The write is refused | "Save changes" is pressed | The notice "It was not saved (<reason>). Nothing was changed; try again." shows |
| AC-13 | No tonics | `/admin/tonics` loads | "Nothing here yet" and "Add" show |
| AC-14 | The owner clicks a column heading | The table | Rows are sorted by that column; a second click reverses it |
| AC-15 | A row's name is pressed | The page changes | `/admin/tonics/<id>` opens |
| AC-16 | No session | `/admin/tonics` is opened | The visitor ends on `/admin/sign-in` |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Invalid input | Required empty; over the limit | Inline messages (AC-7, AC-8); nothing saved |
| Refused write | Server answers 422 or an error | The notice (AC-12) |
| Empty | No tonics / no match | The two empty variants (AC-13) |
| Not permitted | No session | Redirect (AC-16) |
| Confirm | Delete | Asked first (AC-11) |

**Data touched** — every tonic field of the schema; `position` and `_invented` are never shown.

**Requirement ADMIN-005 — One tonic's record**

*As the* owner, *I want to* open one tonic and change its price, days, photograph and stock, *so that* the jar's page tells the truth.

Behaviour:

1. `/admin/tonics/:id` shows a trail "Tonics / <name>", the name as heading, the note "To mark this jar out of stock, change Stock on the Selling tab and save. Add the date of the next batch if you know it.", and tabs Basics, Selling, On the jar and Pictures holding the schema's fields; "Last changed" is shown and cannot be typed into.
2. "Save changes" saves the record; a "Saved." notice shows after a successful save; required-empty and over-limit values are refused with the same messages as ADMIN-004. A refused write shows "It was not saved (<reason>). Nothing was changed; try again."
3. "Delete" asks "Delete <name>?" and, on confirm, removes the record and returns to `/admin/tonics`.
4. The photograph and second photograph controls upload a chosen file and show it; a failed upload leaves the field as it was and shows the notice.
5. An id with no record shows "This record is not here", the line "It may have been deleted since the link was made." and a "Back to the list" button.
6. After a save, a visitor reading the public page sees the new values on the next page load; the form follows the stored record.

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | `/admin/tonics/lotus-heart` | The page loads | The heading "Lotus heart", the stock note (`admin-stock-note`), four tabs and the stored values show (price 135000, days 16, stock In stock) |
| AC-2 | The Selling tab | Price is changed to 140000 and "Save changes" pressed | "Saved." shows; `GET /v1/tonics/lotus-heart` holds 140000; `/tonics/lotus-heart` shows 140.000 ₫ |
| AC-3 | The Selling tab | Stock is changed to "Out of stock", the next batch date "2027-02-01" entered and saved | The public page's status line reads "Out of stock · next batch about 01/02/2027" |
| AC-4 | The Selling tab | The next batch date is typed "tomorrow" and saved | The notice "It was not saved (…)" names the next batch field; nothing changes |
| AC-5 | The Basics tab (Photograph; the Pictures tab holds the second photograph) | A new file is chosen for the photograph and saved | The record's `image` is the uploaded address and the public page shows the new picture |
| AC-6 | A required field is emptied | "Save changes" is pressed | "<Label> is needed" shows on the field and nothing is saved |
| AC-7 | "Last changed" | The owner reads it | It shows the last save's date and time and cannot be edited |
| AC-8 | "Delete" pressed and confirmed | The question | The tonic is removed and the browser goes to `/admin/tonics` |
| AC-9 | `/admin/tonics/nothing` | The page loads | "This record is not here", its line and "Back to the list" show; the button goes to `/admin/tonics` |
| AC-10 | No session | `/admin/tonics/lotus-heart` is opened | The visitor ends on `/admin/sign-in` |
| AC-11 | A text field | Its limit is reached | Typing stops at the schema limit |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Not found | Unknown id | "This record is not here" (AC-9) |
| Invalid input | Empty required; over a limit; a bad date | Messages (AC-4, AC-6) |
| Refused or failed write | 401, 422, network | The notice (AC-4); a 401 also sends the owner to sign-in |
| Upload failure | The picture cannot be kept | The notice with the reason; the stored picture is unchanged |
| Conflict | Changed in another tab meanwhile | The form follows the stored record when it is fetched again; a save writes the fields the form holds (last write wins) |

**Data touched** — one tonic, every schema field; the uploaded pictures.

**Requirement ADMIN-006 — Questions and shop details**

*As the* owner, *I want to* edit the questions and the delivery details the site shows, *so that* visitors read what is true.

Behaviour:

1. `/admin/questions`, titled "Questions", is a list with the search "Search questions", the filter "Topic" (Ordering, Delivery, Keeping, Who it is for), an "Add" button and a table of Question, Topic and Last changed (the answer is edited in the dialog, not shown in the table), with the same add, edit, delete, empty and refusal behaviour as ADMIN-004. A question is at most 120 characters and an answer at most 500.
2. `/admin/shop`, titled "Shop details", has two panels, "Delivery" (note "Shown on the how-to-order page.") with Days to a door in Hanoi, Delivery fee in Hanoi, Free delivery in Hanoi from, Elsewhere in Vietnam, Collecting in Hanoi and How people pay; and "Messages" (note "How fast a customer can expect an answer.") with Hours to a reply, at most, and Last changed (not editable). It opens with the stored values in the fields — never blank. "Save changes" saves the record and shows "Saved."; required fields (hours to a reply, days to a door, delivery fee) left empty show "<Label> is needed" and nothing is saved.
3. A change shows on `/how-to-order` and on the pages reading the shop record the next time they load; a changed question shows in the how-to-order list.

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | The seeded records | `/admin/questions` loads | Eight rows with question, topic and last changed; the search and Topic filter are shown |
| AC-2 | The Topic filter | "Delivery" is chosen | Three rows |
| AC-3 | "Add" | A question, topic "Keeping" and an answer are entered and saved | The question is the first row and is last on `/how-to-order#questions` |
| AC-4 | A question is edited | The answer is changed and saved | `/how-to-order` shows the new answer when that row is opened |
| AC-5 | A question | Its text is 121 characters | The form stops typing at 120 |
| AC-6 | `/admin/shop` | The page loads | Fields show 2, 25000, 300000, the three texts and 24, never blank; "Last changed" is read-only |
| AC-7 | `/admin/shop` | The fee is changed to 30000 and "Save changes" pressed | "Saved." shows and `/how-to-order` shows 30.000 ₫ in the Hanoi row |
| AC-8 | `/admin/shop` | "Days to a door in Hanoi" is emptied and saved | "Days to a door in Hanoi is needed" shows and nothing is saved |
| AC-9 | `/admin/shop` | The two panel titles and notes are read | "Delivery" / "Shown on the how-to-order page." and "Messages" / "How fast a customer can expect an answer." |
| AC-10 | A question is deleted and confirmed | `/how-to-order` loads | The question is gone and the numbering closes up |
| AC-11 | No session | `/admin/questions` and `/admin/shop` are opened | The visitor ends on `/admin/sign-in` |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Invalid input | Empty required, over a limit | Messages (AC-5, AC-8) |
| Shop page save refused | Server refuses or cannot be reached | The design shows "Saved." at once and draws no failure message; see §7 |
| Not permitted | No session | Redirect (AC-11) |

**Data touched** — every question field and every shop field of the schema.

## 5. Screens

| Screen | Section in the design | Functions it serves | States that must exist |
|---|---|---|---|
| Owner sign-in | `/admin/sign-in` — dark half (wordmark, heading, line, three tasks, back link) and form half | ADMIN-001, ADMIN-002 | default; field error; signed-in "Continue" line |
| Overview | `/admin` — four figures, "Your jars" panel, notice | ADMIN-003 | default; no tonics |
| Tonics list | `/admin/tonics` — hint, search, filters, table, add / edit dialog, delete question | ADMIN-004 | default; filtered; nothing matches; nothing yet; dialog open (add or edit); delete confirm; write refused |
| Tonic record | `/admin/tonics/:id` — trail, four tabs, save, delete | ADMIN-005 | default; saved; write refused; not found |
| Questions | `/admin/questions` — same list kit | ADMIN-006 | default; filtered; nothing matches; nothing yet; dialog open; delete confirm |
| Shop details | `/admin/shop` — two panels | ADMIN-006 | default; saved |
| Area frame | Left menu, top bar, sign-out | ADMIN-002 | default |

## 6. Non-functional requirements

| Area | Requirement |
|---|---|
| Security | The cookie is HttpOnly and SameSite; Secure over https; the password is compared in constant time or by hash; no credential is in the repository, logs, responses or browser storage |
| Security | After 5 failed sign-ins from one address within 15 minutes, the 6th is refused with 429 whatever the password |
| Session | A session lives at most 7 days and ends at sign-out |
| Responsive | The area is usable from 360px wide: the menu collapses behind its trigger and the table scrolls inside its box |
| Accessibility | Every form field is labelled; the password field is a password field with `autocomplete="current-password"`; the sign-out button has the accessible name "Sign out"; Enter submits the sign-in form |
| Localisation | Copy is in English; prices in dong as on the public site |

## 7. Dependencies and assumptions

- **Depends on:** the `data` module for every read, write and upload; the deployment's `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables.
- **Assumption:** one owner, one set of credentials; no password reset (the owner changes the environment values to change them).
- **Assumption:** session length 7 days and a limit of 5 failed attempts per 15 minutes per address are sensible defaults for a shop owner on a phone; changing either is a one-line change.
- **Assumption:** the one-tap "Mark out of stock" button and the shop page's "Saved." notice are as the approved design draws them, with no failure message of their own (see below).

| Open question | Proposed default | Who decides |
|---|---|---|
| Should the one-tap stock button and the shop page tell the owner when a save was refused? The design draws no such message | Keep the design: the stock badge keeps the stored state when a write fails; a 401 always sends the owner to sign-in. Raise it again if the owner reports a silent failure | Owner |
| Should the owner be able to add a new "what it is for" choice? | No: the five choices are the schema's; adding one is a change in the Studio | Owner |

## 8. Traceability

| Plan item | Requirement ids | Test cases |
|---|---|---|
| Owner sign-in and session for the management area | ADMIN-001, ADMIN-002, ADMIN-003, ADMIN-004, ADMIN-005, ADMIN-006 | `test-cases/owner-sign-in-and-session-for-the-management-area.md` |
