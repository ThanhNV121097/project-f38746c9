# SRS — Data

Module: `data`
Design: [View the approved design](http://localhost:9401)
Design system: `design/design-system.md`

> Covers the three collections of An Trà (tonics, faqs, shop), how they are kept and served, and the frontend's single data module. The owner's sign-in, which every write depends on, is in `docs/admin/SRS.md`; the pages that show the records are in `docs/site/SRS.md`.

## 1. Purpose

The six tonics, the questions people ask and the shop's delivery details must live in a database the owner can change, so that a price changed or a jar marked out of stock in the private area shows on the public site at once. Today these are JSON files in the frontend and nothing the owner does survives a reload. Without this module the owner's three tasks (change a price, add a tonic with its photograph, mark one out of stock) do nothing.

## 2. Actors

| Actor | Who they are | What they may do in this module |
|---|---|---|
| Visitor | Anyone, no session | Read lists and single records of every collection |
| Owner | The signed-in owner (`docs/admin/SRS.md`) | Everything a visitor may do; add, change and remove records; upload a picture |

## 3. Scope

**In scope** — the function specified below, by its plan title:

- Site data from the database

**Out of scope**

- Sign-in, session and the cookie — belongs to the `admin` module; this module only checks that a session exists.
- The rendering of any page — belongs to `site` and `admin`.
- Public adds (an order, a booking, a message) — deliberately none: no collection takes a visitor's write. Messages go to Agent Team's inbox, not to this database, and nothing is sold online.
- Orders, customers, payments, stock counts — not built; a tonic's stock is the two states in the schema (`in_stock`, `out_of_stock`), not a quantity.

## 4. Functional requirements

### 4.1 Site data from the database

**Requirement DATA-001 — Three collections kept as the design had them**

*As the* owner, *I want* the six tonics, the eight questions and the shop details to be exactly what I edited in the Studio, *so that* nothing I wrote is lost when they move into the database.

Behaviour:

1. The database holds three collections, described by `code/frontend/src/data/schema.json`: tonics, faqs, shop. Each record has a text id and one value per field the schema names; a price is a number in dong, a list is a list of text, an image is a text address. A record also carries its `_source` mark (`owner`, `assumed` or `web:<page>`), returned under the same name, and the design's own marks (`_picture`, `_invented`) unchanged.
2. A first start seeds every record of `tonics.json` (6), `faqs.json` (8) and `shop.json` (1) exactly as they are: ids, texts, prices, days, stock, lists, picture paths (`/images/...`), `next_batch_date` and `updated_at` instants. A name, price or id that differs from the file after seeding is a defect. Running the seed twice does not duplicate a record.
3. Every record has `updated_at` (the file's own value when it has one, else the time of seeding; set again by every write) and a place in the owner's order, `position`. For a seeded record `position` is the file's own value (tonics 1–6, faqs 1–8) and 0 for the shop record, which preserves the order the owner arranged; a record added later takes the largest position in its collection plus one.
4. A text field whose schema entry has `max` refuses more than that many characters (for example tonic `name` 60, `summary` 140, `description` 500; faq `answer` 500; shop `payment` 160).

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | A fresh database after the seed | The three collections are listed | tonics total 6, faqs total 8, shop total 1 |
| AC-2 | The seed | Tonic `lotus-heart` is read | name "Lotus heart", need `sleep`, price 135000, days 16, stock `in_stock`, jar "240 ml", ingredients ["Lotus heart","Lotus seed","Rock sugar"], image `/images/tonic-lotus-heart-2.webp` |
| AC-3 | The seed | Tonic `mixed-box` is read | price 389000, days 35, stock `out_of_stock`, next_batch_date "2027-01-08" |
| AC-4 | The seed | Shop `an-tra` is read | reply_hours 24, hanoi_days 2, hanoi_fee 25000, free_from 300000 and the three texts of `shop.json` |
| AC-5 | The seed | Every record is compared with its JSON entry | Every schema field, `_source`, `_picture` and `_invented` is equal; `updated_at` is the same instant |
| AC-6 | The seed has been applied | It is applied again | Counts are still 6, 8, 1 |
| AC-7 | The seed | Tonics are listed with no sort | Order is ginger-honey, lotus-heart, artichoke, chrysanthemum, cinnamon, mixed-box |
| AC-8 | Any tonic | A field with `max` 60 is written with 61 characters | Refused (DATA-003 AC-6) |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Seed already applied | Records exist | No duplicate, no overwrite of what the owner has changed since |
| Over the maximum | A text longer than its `max` | Refused with 422 (DATA-003) |
| Permission | — | Not applicable here; see DATA-003 |

**Data touched** — every field of `schema.json`: tonics (name, image, need, purpose, summary, price, days, days_note, stock, next_batch_date, jar, pack, ingredients, dose, water, when, keeping, not_for, taste, description, image_back, position, updated_at); faqs (question, topic, answer, position, updated_at); shop (reply_hours, hanoi_days, hanoi_fee, free_from, elsewhere, pickup, payment, updated_at).

**Requirement DATA-002 — Reading: paged lists, filters, search, sort, one record**

*As a* visitor or the owner, *I want to* ask the database for a page of records, filtered, searched and ordered, *so that* a page of twelve never hides a match on another page.

Behaviour:

1. `GET /v1/<collection>` answers `{"items": [...], "total": n, "page": p, "limit": l}`; `total` is every match, not the page. Defaults: page 1, limit 12; limit is at most 100 whatever is asked; a page or limit that is not a positive whole number takes the default; a page past the end answers an empty `items` with the real `total`.
2. Any schema field can filter: `<field>=value` is an exact match; `<field>=a&<field>=b` is any of them; for a list field (ingredients) a record matches when its list holds the value; `<field>_from=` and `<field>_to=` are an inclusive range over prices, numbers and ISO dates; an empty value filters nothing. A field the schema does not name answers 422 with the field's name.
3. `q=<words>` is the site's search: case and accents are ignored ("cua lo" finds "Cửa Lò"), every word must be found, over the fields named in `search=<field,field>` (each must be a schema field, else 422 naming it) or, without it, over the default searched fields of the collection, and only those: tonics — `name`, `purpose`, `summary`, `jar`, `pack`, `dose`, `water`, `when`, `keeping`, `not_for`, `taste`, `description`; faqs — `question`, `answer`; shop — `elsewhere`, `pickup`, `payment`. The default never reads a list (`ingredients`), an image, a choice field (`need`, `stock`, `topic`), a number, a date (`next_batch_date`), `days_note`, `position` or `updated_at`; they can be named in `search=` only on purpose. A search term is matched as a part of a word (so "ginger" finds "Ginger and honey" and "The ginger jar").
4. `sort=<field>` ascending or `sort=-<field>` descending on any schema field, `updated_at` included (`updated_at` descending, then id, so a record the owner has just edited is first). Without a sort the order is `position`, then id — the owner's arranged order, not id order and not seed time.
5. `GET /v1/<collection>/<id>` answers the record; an id that does not exist answers 404.
6. Records come back with the JSON's field names. Prices and numbers are JSON numbers; `ingredients` is a JSON list of text; `updated_at` is an RFC 3339 instant. Reading needs no session.
7. The browser calls `/api/v1/...`; the edge removes `/api`, so the server serves `/v1/...`.

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | The seed | `GET /v1/tonics` | `total` 6, `page` 1, `limit` 12, six items in position order |
| AC-2 | The seed | `GET /v1/tonics?limit=1000` | `limit` is 100 |
| AC-3 | The seed | `GET /v1/tonics?limit=2&page=2` | Items 3 and 4 (artichoke, chrysanthemum), `total` 6 |
| AC-4 | The seed | `GET /v1/tonics?page=9` | `items` empty, `total` 6 |
| AC-5 | The seed | `GET /v1/tonics?need=slump` | Chrysanthemum and cinnamon, `total` 2 |
| AC-6 | The seed | `GET /v1/tonics?need=sleep&need=cold` | Lotus heart and ginger and honey |
| AC-7 | The seed | `GET /v1/tonics?stock=in_stock` | Five tonics, no mixed box |
| AC-8 | The seed | `GET /v1/tonics?price_from=90000&price_to=118000` | Ginger and honey (95000), cinnamon (98000), artichoke (118000); a tonic at exactly 90000 or 118000 would be included |
| AC-9 | The seed | `GET /v1/tonics?need=` | All six: an empty value filters nothing |
| AC-10 | The seed | `GET /v1/tonics?q=GINGER` | `total` 2: Ginger and honey (its name) and Mixed box (its `not_for` reads "Contains honey in the ginger jar: not for children under 1 year."), in position order |
| AC-11 | A record holding "Cửa Lò" in a searched text field | `q=cua lo` and `q=CỬA` | The record is returned by both |
| AC-12 | The seed | `GET /v1/tonics?q=honey&search=name` | Only records whose name holds "honey" |
| AC-13 | 13 tonics exist and the 13th, on page 2 of a plain list, is named "Zinnia" | `GET /v1/tonics?q=zinnia&limit=12` | `total` 1 and Zinnia is the only item on page 1 (search runs over all records, not over a page) |
| AC-14 | The seed | `GET /v1/tonics?sort=-price` | Mixed box, lotus heart, artichoke, cinnamon, ginger and honey, chrysanthemum |
| AC-15 | The owner has just saved cinnamon | `GET /v1/tonics?sort=-updated_at` | Cinnamon is first |
| AC-16 | The seed | `GET /v1/tonics` with no sort after the owner changes cinnamon's price | The order is still the position order |
| AC-17 | The seed | `GET /v1/tonics/lotus-heart` | The record, with `ingredients` a list and `price` a number |
| AC-18 | The seed | `GET /v1/tonics/nothing` | 404 |
| AC-19 | The seed | `GET /v1/tonics?colour=red` | 422 naming `colour` |
| AC-20 | No session | `GET /v1/tonics`, `GET /v1/shop/an-tra` | 200 for both |
| AC-21 | The seed | `GET /v1/faqs?topic=delivery` | Three questions in position order |
| AC-22 | The seed | `GET /v1/tonics?q=lotus` | `total` 1: Lotus heart only (Mixed box holds "Lotus heart" only in its `ingredients` list, which the default search does not read) |
| AC-23 | The seed | `GET /v1/tonics?q=in_stock`, then `?q=2026` | `total` 0 for both (`stock` and `updated_at` are not default searched fields) |
| AC-24 | The seed | `GET /v1/tonics?q=in_stock&search=stock` | `total` 5 (a field named in `search=` is searched) |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Not found | Unknown record id | 404 (AC-18) |
| Invalid input | Unknown filter or sort field; a range edge that is not a number or date for its field | 422 naming the field |
| Boundary | `limit` above 100; `page` past the end | Capped at 100; empty page with real total (AC-2, AC-4) |
| Permission | — | Not applicable: reads are public |

**Data touched** — reads every field of every collection.

**Requirement DATA-003 — Writing: add, change, remove, behind the owner's session**

*As the* owner, *I want to* add a tonic, change a price, mark one out of stock, edit a question or the shop details, and remove a record, *so that* the site tells the truth about today's batch.

Behaviour:

1. `POST /v1/<collection>` adds a record: the server makes its id, `created_at` and `updated_at`, and the place in the order (largest position plus one). The id of a new tonic is a short readable form of its name (for example "Rose petal" becomes `rose-petal`), made unique by a numeric suffix when taken; the id is final once made. `PUT /v1/<collection>/<id>` changes one: the fields in the request replace the stored ones, fields not in the request keep their values, and `updated_at` is set again. `DELETE /v1/<collection>/<id>` removes one. The three answer 401 without the owner's session, and the 401 is the same whether or not the record exists.
2. A request body field the schema does not name answers 422 with the field's name. The marks the owner's screens send back with a whole record — `id`, `_source`, `_picture`, `_invented`, `created_at`, `updated_at`, `position` — are accepted and ignored on a change (a visitor-visible value the owner cannot choose is stamped by the server).
3. A text longer than its schema `max` answers 422 with the field's name. A required field that is missing or empty, a value not among a field's `options` (for example a stock of "maybe"), a price below 0 or not a number, `days` that is not a whole number of at least 1, and a `next_batch_date` that is neither empty nor a real date written YYYY-MM-DD all answer 422 with the field's name. The 422 body is `{"error": "<a sentence naming the field>"}`.
4. `PUT` or `DELETE` of an id that does not exist answers 404 (never creates). Two changes to one record: the later request wins; nothing is merged beyond the fields each request names.
5. No collection takes a write from someone without a session; there is no public add and no rate-limited add route.
6. A write changes only the database; the public site shows it on the next read (DATA-005).

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | No session | `POST /v1/tonics`, `PUT /v1/tonics/lotus-heart`, `DELETE /v1/tonics/lotus-heart` | 401 each, and the record is unchanged |
| AC-2 | No session | `PUT /v1/tonics/does-not-exist` | 401, the same as for an existing record |
| AC-3 | The owner's session | `PUT /v1/tonics/lotus-heart` with `{"price": 140000}` | 200; the record's price is 140000, every other field is as before, `updated_at` is later |
| AC-4 | The owner's session | `PUT /v1/tonics/lotus-heart` with `{"stock": "out_of_stock"}` | 200; `GET /v1/tonics?stock=out_of_stock` lists lotus heart and the mixed box |
| AC-5 | The owner's session | `PUT` with the whole record as the admin form sends it (id, `_source`, `_picture`, `_invented`, `updated_at`, `position` included) and one changed price | 200; only the price changes; `_source` and `_invented` are unchanged |
| AC-6 | The owner's session | `PUT` with a `name` of 61 characters | 422, the message names `name`; the record is unchanged |
| AC-7 | The owner's session | `PUT` with a `name` of exactly 60 characters | 200 |
| AC-8 | The owner's session | `PUT` with `{"colour": "red"}` | 422 naming `colour` |
| AC-9 | The owner's session | `PUT` with `{"stock": "maybe"}` | 422 naming `stock` |
| AC-10 | The owner's session | `PUT` with `{"price": -1}` and then `{"price": "free"}` | 422 naming `price` for both |
| AC-11 | The owner's session | `PUT` with `{"days": 0}` | 422 naming `days` |
| AC-12 | The owner's session | `PUT` with `{"next_batch_date": "2027-02-30"}` and then `"08/01/2027"` | 422 naming `next_batch_date` for both; `""` and `"2027-01-08"` are accepted |
| AC-13 | The owner's session | `PUT` with `{"name": ""}` | 422 naming `name` |
| AC-14 | The owner's session | `POST /v1/tonics` with a complete tonic named "Rose petal" | 201; the answer holds a server-made id `rose-petal`, `created_at`, `updated_at`; position 7 |
| AC-15 | The owner's session | A second tonic named "Rose petal" is added | The new id is different (`rose-petal-2`) and the first is untouched |
| AC-16 | The owner's session | `POST /v1/tonics` with `name` missing | 422 naming `name`; nothing is added |
| AC-17 | The owner's session | `POST /v1/tonics` with an `id` of `x` in the body | The id the server makes is used, not `x` |
| AC-18 | The owner's session | `PUT /v1/shop/an-tra` with `{"hanoi_fee": 30000}` | 200; `GET /v1/shop/an-tra` shows 30000 |
| AC-19 | The owner's session | `PUT /v1/faqs/collect` with a changed `answer` | 200; the list shows it at the same position |
| AC-20 | The owner's session | `DELETE /v1/tonics/<new id>` | 204 with no body; `GET` of it answers 404 and the total drops by one |
| AC-21 | The owner's session | `PUT /v1/tonics/nothing` | 404 |
| AC-22 | Any session state | `POST /v1/orders` or `POST /v1/messages` | 404: no such collection |
| AC-23 | A visitor with no session posts 30 times to `/v1/tonics` | Any | All 30 answer 401 (not 429): there is no public add |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Not permitted | No session or an expired one | 401; nothing written; the frontend treats it as the end of the session (ADMIN-002) |
| Invalid input | Field over `max`, empty required, not in `options`, bad number or date | 422 `{"error": …}` naming the field; nothing written (AC-6 to AC-16) |
| Boundary | Text exactly at `max` | Accepted (AC-7) |
| Not found | PUT or DELETE of an unknown id | 404 (AC-21) |
| Conflict | Two changes at once | Later request wins; fields not named by a request keep what the other wrote |
| Seeded record deleted | Owner deletes a seeded tonic or the shop record | Allowed; the public pages draw without it (`docs/site/SRS.md` §7); not restored by a restart |

**Data touched** — as DATA-001; additionally `created_at` on a record added through the API.

**Requirement DATA-004 — Pictures**

*As the* owner, *I want to* upload a photograph for a tonic, *so that* a new tonic has its own picture.

Behaviour:

1. `POST /v1/uploads` (multipart form, field `file`) with the owner's session keeps the picture as a WebP resized for the site and answers 200 `{"url": "<address>"}`; an image field (`image`, `image_back`) stores that address. The storage host is the object store the deployment is configured with for pictures; the url is an address on it. When none is configured (a local run) the server keeps the file on its own disk and the url is under `/v1/files/`, served by the server itself. Either way the url opens a WebP picture.
2. Checks run in this order: no session answers 401; a missing `file` answers 422; a file larger than 5 MB (5,242,880 bytes; a file of exactly that size is accepted) answers 413 `{"error": "The picture is larger than 5 MB. Choose a smaller one."}`; a file that is not a picture (JPEG, PNG or WebP are accepted) answers 422. A refused upload keeps nothing, at the storage host or on disk.
3. The six seeded pictures keep their `/images/...` addresses, which the frontend itself serves.

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | The owner's session | A JPEG of 1 MB is posted as `file` | 200 `{"url": …}`; the address opens a WebP picture (under `/v1/files/` on a local run, on the storage host otherwise) |
| AC-2 | The owner's session and the url from AC-1 | A tonic is added with `image` set to it | The tonic's page shows that picture |
| AC-3 | No session | `POST /v1/uploads` | 401, nothing kept |
| AC-4 | The owner's session | A text file is posted as `file` | 422, nothing kept |
| AC-5 | The owner's session | No `file` field | 422 |
| AC-6 | The seed | `GET /v1/tonics/ginger-honey` | `image` is `/images/tonic-ginger-honey.webp` |
| AC-7 | No storage host (a local run) | A picture is uploaded | `url` is under `/v1/files/` and opens |
| AC-8 | The owner's session | A JPEG of exactly 5,242,880 bytes is posted | 200 with a `url` |
| AC-9 | The owner's session | A JPEG of 5,242,881 bytes is posted | 413 with the sentence naming 5 MB; nothing is kept (no file on disk or at the storage host) |
| AC-10 | The owner's session | A 6 MB file that is not a picture is posted | 413 (the size is checked before the type); nothing is kept |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Not permitted | No session | 401 (AC-3) |
| Invalid input | Not a picture; too large | Refused, nothing kept (AC-4); the screen shows the server's sentence |
| Upstream failure | The storage host is down | The write fails with an error sentence; no record points at a missing picture because the record is saved only after the upload returned |

**Data touched** — the uploaded file; the `image` and `image_back` addresses of a tonic.

**Requirement DATA-005 — The frontend reads and writes through one module**

*As a* visitor or the owner, *I want* every page to show what the database holds the moment it is saved, *so that* the site, the private area and the database never disagree.

Behaviour:

1. `src/data/index.ts` is rewritten and nothing else of the design changes. Every name it exports today is still exported, with what it returns today (`useCollection`, `useRecord`, `schema`, the types, `saveRecord`, `deleteRecord`, `uploadPicture`, `newId`, and the others). The base address is `import.meta.env.VITE_API_URL`, else `/api`.
2. `useCollection(name, query)` fetches page by page: the first page on mount, `loadMore` appends the next; with `page` given, `items` is that page alone. It sends the whole query to the API — `where` as filters (a list as repeated parameters, a range as `_from` and `_to`, an empty value not sent), `q`, `search`, `sort`, `page`, `limit` = `pageSize` — so search and filters are answered by the database and never run over the page already loaded. It returns `items`, `total` (the API's), `pages`, `page`, `hasMore`, `loading`, `error` and `loadMore`; `loading` is true while a request is in flight and `error` carries the failure. `useRecord(name, id)` fetches one record.
3. `saveRecord` adds (no id: POST) or changes (id: PUT) with the session cookie sent (`credentials: "include"`) and answers the saved record; `deleteRecord` removes; `uploadPicture` posts the file and answers the url. Each throws an `Error` whose message is the server's `error` sentence on any answer that is not 2xx. After a successful write every `useCollection` and `useRecord` reading that collection fetches again.
4. Every request a hook makes goes through `track()` of `src/lib/first-data.ts`, so on the first load the page's content waits, hidden, until those requests have ended, at most 1.5 s.
5. `schema.json` stays. Every other file in `src/data/` (`tonics.json`, `faqs.json`, `shop.json`) is deleted.
6. No component changes: the paging, lazy loading and loading states already designed use this contract.

**Acceptance criteria**

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | The built site | `src/data/` is listed | Only `index.ts` and `schema.json` |
| AC-2 | The home page loads | The network is read | `GET /api/v1/tonics` with `sort=position` and `limit=50` |
| AC-3 | `/tonics` with "Sleep" pressed | The network is read | The request carries `need=sleep` and the rows come from the answer |
| AC-4 | `/tonics` with "In stock now" pressed | The network is read | The request carries `stock=in_stock` |
| AC-5 | The admin list with 25 tonics, search "rose" typed | The network is read | A request with `q=rose` is sent and the table shows the database's matches over all 25 |
| AC-6 | The admin list on page 2 with 20 a page | The network is read | The request carries `page=2&limit=20` |
| AC-7 | A catalogue calls `loadMore` | The network is read | The next page is requested and appended to `items` |
| AC-8 | The owner saves a new price in `/admin/tonics/lotus-heart` | Without reloading, the visitor opens `/tonics/lotus-heart` in the same app | The new price shows; the list and the record were fetched again |
| AC-9 | The owner presses "Mark out of stock" on the admin list | The overview in the same app is read | The "Out of stock" count and the jar's badge have changed without a reload |
| AC-10 | A write is refused with 422 "name is at most 60 characters" | `saveRecord` | It throws an Error with that message, shown by the screen as "It was not saved (…). Nothing was changed; try again." |
| AC-11 | The API is slow (1.2 s) | The page opens | The content is hidden until the requests end (at most 1.5 s), then appears whole and nothing moves |
| AC-12 | Any collection | `useRecord("tonics", "nothing")` | `item` is undefined and `loading` is false once the 404 has answered, and the tonic page shows "That jar is not here" |
| AC-13 | The owner adds a tonic with a photograph | `uploadPicture` then `saveRecord` | The url from the upload is the stored `image` |
| AC-14 | The API cannot be reached | A list loads | `error` is set and `items` stays as it was; no component changes are needed |

**Failure, boundary and permission behaviour**

| Case | Condition | Expected behaviour |
|---|---|---|
| Upstream failure | The API is down or answers a non-2xx | A read sets `error` and leaves loaded `items`; a write throws an Error carrying the server's sentence (AC-10, AC-14); the approved pages draw no error screen, so none is added |
| Permission | A write answers 401 | The write throws; the admin area treats the session as ended (ADMIN-002) |
| Loading | The first request is pending | `loading` is true; the first load is held (AC-11) |

**Data touched** — all collections through the endpoints above; the session cookie is sent, never read by script.

## 5. Screens

The module has no screen of its own. It serves the screens of the other two modules.

| Screen | Section in the design | Functions it serves | States that must exist |
|---|---|---|---|
| Public pages (home, the six, one tonic, how to order, contact) | See `docs/site/SRS.md` §5 | DATA-002, DATA-005 | The states the site module lists |
| Admin overview, tonics list, tonic record, questions, shop details | See `docs/admin/SRS.md` §5 | DATA-002 to DATA-005 | The states the admin module lists |

## 6. Non-functional requirements

| Area | Requirement |
|---|---|
| Performance | `GET /v1/tonics?limit=12` answers within 300 ms at p95 against 500 seeded-shape records on the local run, measured over 100 sequential requests |
| Performance | The first page load holds its content for at most 1.5 s (`FIRST_DATA_MAX_MS`) when the API is delayed by 1.2 s |
| Privacy | The database holds no visitor data; the owner's email and password are never in the repository or the database (`docs/admin/SRS.md`) |
| Integrity | A refused write (401, 404, 422) leaves the record byte-for-byte unchanged |
| Localisation | Records keep the English text and the dong amounts the owner entered; no conversion |

## 7. Dependencies and assumptions

- **Depends on:** the `admin` module for the session check every write makes; the storage host (or the server's own disk on a local run) for pictures; the frontend scaffold's `src/lib/first-data.ts`.
- **Assumption:** `position` of a seeded record is the file's own `position` value (tonics 1–6, faqs 1–8), because the order of the owner's file is the same and the value was already part of the records the owner edited; it is not re-numbered from 0. If TL prefers a 0-based index the order is identical.
- **Assumption:** a deleted seeded record stays deleted; the seed runs once.
- **Assumption:** the public lists stay under 50 tonics. Home, The six and the admin overview each ask for `limit=50` (DATA-005 AC-2), so a 51st tonic would not appear on them. The owner keeps a handful of tonics; if the catalogue ever grows past 50, those three pages need paging first.
- **Assumption:** the `need` and `stock` choices come from the schema's `options`; adding a new need is a schema change made in the Studio, not through the API.

| Open question | Proposed default | Who decides |
|---|---|---|
| Does the tonic's "mark out of stock" one-tap button need a failure message? The design's button draws none | The badge keeps its old state when the write fails (the data is fetched again only after a successful write); no message is added | Owner |
| Does the shop page's "Saved." notice wait for the server's answer? The design shows it at once | Keep the design; the server's refusal of an over-long field cannot happen from the form, which stops typing at `max` | TL |

## 8. Traceability

| Plan item | Requirement ids | Test cases |
|---|---|---|
| Site data from the database | DATA-001, DATA-002, DATA-003, DATA-004, DATA-005 | `test-cases/site-data-from-the-database.md` |
