# Vibe Salsa — website content and migration brief

Research date: September 10, 2026. Purpose: provide another coding agent with the existing website’s content structure, business facts, product information, and migration decisions.

This is a source-linked summary with short original copy suggestions, not a verbatim export. Sources were retrieved through public web extraction; some responses are cached with different crawl dates. Prices and schedules below describe published listings, not independently confirmed business operations. Layout descriptions refer to content order, not a visual design audit. No checkout or contact form was submitted.

## 1. Business identity and homepage content

Vibe Salsa operates salsa and bachata classes and social dancing in Ottawa. Its positioning emphasizes approachable lessons, community, lively parties, and welcoming beginners alongside experienced dancers. A partner and previous dance experience are not required. The homepage says beginner and intermediate/advanced classes run concurrently.

Existing hero slogan: “Feel the Beat, Find Your Vibe!”

Homepage order:

1. Shared navigation and registration button.
2. Hero slogan, short learning-oriented subheading, package/schedule link.
3. Class overview with three image-backed offerings: bachata, salsa, and social dancing. Each has a purchasing link.
4. About section describing the Ottawa community and its inclusive entry point; contact link.
5. Weekly venue section with Tuesday and Thursday information and map links.
6. Closing registration invitation, email, copyright, agency credit, and Facebook link.

Its voice is enthusiastic and informal. Claims about having the biggest crowds or best parties are promotional assertions, not substantiated rankings.

Source: [Homepage](https://vibesalsa.com/).

## 2. Existing navigation and page roles

Shared navigation links to the homepage, pricing, a seasonal gala, the blog archive, contact, and the dedicated bachata event page. The persistent registration CTA opens the shop. Package/schedule and class-purchase CTAs on the homepage open the pricing page.

Core routes:

- `/` — brand introduction and overview.
- `/services/` — package comparison and purchasing links.
- `/shop/` — catalog and product selection.
- `/vibe-sessions/` — choose Tuesday, Thursday, or both.
- `/contact/` — contact details, message form, map.
- `/category/blogs/` — article archive.
- `/vibe-bachata/` — dedicated bachata event promotion.
- `/product/vibe-salsa-latin-dance-fall-gala-2025/` — observed navigation destination that redirects to a winter gala product.
- `/product/vibe-salsa-winter-dance-gala-2025/` — historical winter gala.

The shop reports 17 products, with 12 shown on its first page and pagination. That first page includes regular class/social passes and an Adriano & Samantha intensive priced at $65–$120. The intensive’s detail page and shop’s second page could not be retrieved, so the inventory here is not an exhaustive export of all 17 listings.

Sources: [Shop](https://vibesalsa.com/shop/), [Blog archive](https://vibesalsa.com/category/blogs/), [Session chooser](https://vibesalsa.com/vibe-sessions/).

## 3. Weekly schedule and venues

Tuesday:

- Venue: Amigo’s Bar.
- Address: 858 Merivale Rd, Ottawa, ON K1Z 5Z4, Canada.
- Bachata: 6:30–7:30 p.m.
- Salsa: 7:30–8:30 p.m.
- Social dancing: from 8:30 p.m.; no fixed end time established.

Thursday:

- Venue: St. Joseph’s Church.
- Address: 174 Wilbrod St, Ottawa, ON K1N 6N8, Canada. Some pages render the street as “174 Rue Wilbrod St.”
- Bachata: 7–8 p.m.
- Salsa: 8–9 p.m.
- Social dancing: from 9 p.m. until late.

The session chooser presents one-day options and a combined option covering both venues. These are recurring weekly schedules; special events can use other dates and venues. Store times in the Ottawa local timezone, `America/Toronto` (implementation recommendation).

Sources: [Session chooser](https://vibesalsa.com/vibe-sessions/), [Thursday social](https://vibesalsa.com/product/social-thursday/).

## 4. Pricing and package rules

The website displays dollar amounts. CAD is a reasonable geographical inference, but an explicit currency designation and tax treatment were not established from the extracted text.

### Single dance: salsa OR bachata, one selected weekday

- Drop-in: $18 for one class.
- Flex: $40 for four classes.
- Six-week package: $55 for six classes, one per week.
- Lessons include the subsequent social.
- Upgrading a six-week single-style package to both styles adds $20, giving six additional classes.

Sources: [Tuesday salsa](https://vibesalsa.com/product/salsa-classes/), [Thursday salsa](https://vibesalsa.com/product/salsa-classes-thursday/), [Tuesday bachata](https://vibesalsa.com/product/bachata-classes/), [Thursday bachata](https://vibesalsa.com/product/bachata-classes-thursday/).

### Salsa AND bachata, one selected weekday

- Drop-in: $22 per evening, including both lessons.
- Flex: $60 for four evenings, meaning eight lessons.
- Six-week package: $75 for six evenings, meaning twelve lessons.
- Social admission is included.

Sources: [Thursday combination](https://vibesalsa.com/product/salsa-bachata-classes-thursday/), [Pricing overview](https://vibesalsa.com/services/). The [Tuesday combination destination](https://vibesalsa.com/product/salsa-bachata-classes/) was discovered in the catalog but its detail fetch failed.

### Social only, one selected weekday

- Drop-in: $10 per evening.
- Flex: $25 for four admissions.
- Six-week package: $30 for six admissions.

Sources: [Thursday social](https://vibesalsa.com/product/social-thursday/), [Pricing overview](https://vibesalsa.com/services/). The [Tuesday social destination](https://vibesalsa.com/product/social/) was discovered but its detail fetch failed.

### Packages covering Tuesday AND Thursday

- Single-style salsa: $40 for four flexible classes; $80 for twelve classes across six weeks. The product range also starts at $18, but the extracted main description does not explain that variation.
- Single-style bachata: $40 for four flexible classes; $80 for twelve classes across six weeks. Displayed range is $40–$80.
- Both styles: $60 for four flexible evenings; $100 for twelve evenings across six weeks, totaling twenty-four lessons.
- Social only: $30 for four flexible admissions; $50 for twelve admissions across six weeks.
- Both single-style six-week packages advertise a $20 upgrade to the combination package.

Sources: [Combined-day salsa](https://vibesalsa.com/product/salsa-classes-tue-thu/), [Combined-day bachata](https://vibesalsa.com/product/bachata-classes-tt-vibes/), [Combined-day combination](https://vibesalsa.com/product/salsa-bachata-classes-tue-thu/), [Combined-day social](https://vibesalsa.com/product/social-tt-vibes/).

### Rules and payment information

The pricing page says flex passes do not expire, and six-week passes expire at the end of their designated session. Beginner and intermediate/advanced classes have the same price. Drop-ins are accepted; the page also describes reserving via a form and paying by e-transfer or cash at the door.

Published e-transfer recipient: `james.r.splinter@gmail.com`. Treat this as a source value needing owner confirmation before enabling payment instructions on a replacement site. The general contact email is different.

The pricing interface groups packages by six-week, flex, and drop-in options, then filters by dance style and Tuesday/Thursday/both. It shows comparison prices, calculated averages/savings, purchase links, and reset controls. A second pricing presentation repeats much of the information.

Source: [Pricing overview](https://vibesalsa.com/services/), recovered through search indexing after direct retrieval timed out.

## 5. Registration and product-page structure

Observed product template:

- Product image, category, name, and price range.
- Membership-type dropdown; clear-selection control.
- Quantity field and add-to-cart button.
- Main description containing schedule, venue, package explanation, session dates, and social inclusion.
- Description and additional-information tabs.
- Some pages show related sessions.

Membership labels vary, including a single-day option, flexible option, and six-week option. Social products sometimes label flex as four weeks even though the pricing policy says flex does not expire.

This resembles a WordPress/WooCommerce catalog based on URL structure, uploaded asset paths, and product controls; the underlying configuration was not inspected. Payment processor, cart/checkout fields, order-confirmation behavior, stock limits, and account requirements remain unverified.

Source example: [Tuesday bachata product](https://vibesalsa.com/product/bachata-classes/).

## 6. Contact and external destinations

- Public telephone: `613-620-6176`.
- General email: `vibesalsa@gmail.com` (readable on the homepage and pricing page; obfuscated in the contact extraction).
- Contact-page address: 858 Merivale Rd, Ottawa, ON K1Z 5Z4, Canada.
- Contact form: required first/last name group, required email, required message, submit button.
- Embedded map exists.
- Shared pages include a Facebook icon/link, but its exact destination was not resolved by extraction.
- The gala’s safety reference links to [Vibe Salsa’s Linktree](https://linktr.ee/vibesalsa). The actual safety protocol text was not recovered.

Source: [Contact page](https://vibesalsa.com/contact/), [Homepage](https://vibesalsa.com/), [Gala](https://vibesalsa.com/product/vibe-salsa-winter-dance-gala-2025/).

## 7. Special events: preserve separately from evergreen content

### Winter gala, 2025 — historical

The retrieved product describes December 27, 2025 at St. Joseph’s, with live band UNO, a photo booth, and hors d’oeuvres. Listed lesson times are bachata 7–8 p.m., salsa 8–9 p.m., social from 9 p.m.

Passes: $15 social only; $20 either lesson plus social; $25 both lessons plus social. It lists three levels: VIP beginner, beginner-intermediate, and intermediate-advanced. It also mentions free parking and an inclusive, safe environment.

Do not display this as upcoming. The navigation, redirect, title, and body disagree about the season: a fall-gala destination redirects to winter, and the winter page still contains fall wording.

Source: [Winter gala product](https://vibesalsa.com/product/vibe-salsa-winter-dance-gala-2025/).

### Vibe Bachata — dated promotion, year not explicit

The page promotes a fifth dedicated bachata event on Friday, June 12. It lists guests Moe + ISA, DJs Dr. James and Soul, and a Le Nordik day-pass giveaway sponsored by realtor Nish Kapoor. Lessons for beginner and intermediate-plus groups start at 8 p.m.; social starts at 9 p.m. Venue: 190 MacLaren St, unit 205, Ottawa, ON K2P 0L6. Admission is $10 for the party or $15 including a lesson.

Treat the offer, artists, giveaway, address, and pricing as specific to that promotion. The year is omitted; do not infer a future recurrence. The product-selection link failed to resolve.

Source: [Vibe Bachata](https://vibesalsa.com/vibe-bachata/).

### Intensive — incomplete listing

The catalog lists an Adriano & Samantha two-hour intensive at $65–$120. Date, venue, variations, and full description are unknown because the detail page did not load.

Source: [Shop](https://vibesalsa.com/shop/), [Discovered intensive destination](https://vibesalsa.com/product/adriano-samantha-2-hour-intensive/).

## 8. Blog and learning-content inventory

The retrieved archive contains three articles, with title, excerpt, category, author, and read-more links. Keep editorial content separate from dated event announcements.

### Beginner salsa timing

Route: `/salsa-timing-for-beginners/`. The article attributes itself to Vibe Salsa and says updated September 12, 2025; the archive attributes the entry to Mike B.

Content outline: identifying musical timing, listening for instrumental cues, practice drills, beginner playlists, common timing mistakes, FAQs, and links to lessons. It references rhythm apps and advertises a timing tracker and starter playlist as CSV resources. Both extracted download controls resolve back to the article rather than distinct downloadable files. Those resources need recovery or replacement before promising downloads. Musical rules in the article are simplified teaching claims; obtain instructor review before treating them as authoritative.

Source: [Beginner timing article](https://vibesalsa.com/salsa-timing-for-beginners/).

### Dominican celebration announcement

Route: `/dancing-dominican-join-the-fiesta-at-vibe-salsas-special-event/`. By James. This promotes a February 27, 2024 celebration and six-week session. It mentions DJ Dr. James, a trip giveaway and costume competition, a demonstration from Sol and Nadège of StudioX, and a Victor Alexis performance. Preserve as an archived event story; do not reuse the offer or booking invitation as current.

Source: [Dominican event article](https://vibesalsa.com/dancing-dominican-join-the-fiesta-at-vibe-salsas-special-event/).

### Reasons to learn salsa

Route: `/10-reasons-why-you-should-do-salsa/`. By James. It frames salsa around exercise, relaxation, coordination, friendships, mental engagement, confidence, expression, body acceptance, cultural interest, and enjoyment. These are article themes, not verified health outcomes or promises to publish unchanged.

Source: [Reasons article](https://vibesalsa.com/10-reasons-why-you-should-do-salsa/).

## 9. Discovered visual assets

These are source-linked asset locations, not downloaded or visually verified files. Their fetches returned cache misses; this does not establish that they are broken for normal visitors. Confirm availability and suitability before use.

- [Logo reference](https://vibesalsa.com/wp-content/uploads/2021/02/vibe-salsa-logo-part-2_PNG.webp), linked by a product-page header.
- [Bachata card reference](https://vibesalsa.com/wp-content/uploads/2023/09/6505212-1024x1024.jpg).
- [Salsa card reference](https://vibesalsa.com/wp-content/uploads/2023/09/6606202-1024x1024.jpg).
- [Social card reference](https://vibesalsa.com/wp-content/uploads/2023/09/6572168-1024x1024.jpg).
- [About-section reference](https://vibesalsa.com/wp-content/uploads/2023/09/00.jpeg).

Asset assignments come from homepage link positions, not image recognition. No verified font names, color values, hero background, image rights, instructor portraits, or complete media library were recovered.

## 10. Content problems to resolve before publication

1. **Session dates disagree.** Tuesday bachata shows July 7; Thursday combination shows July 9; Thursday individual classes show August 20; combined-style Tuesday/Thursday shows August 18/20; Tuesday salsa and combined-day individual-style products show September 29/October 1. Different crawl dates may contribute. Store the confirmed session centrally rather than selecting a date from these snapshots.
2. **Weekday copy errors.** Thursday salsa and combined-day salsa have secondary descriptions saying Tuesday only. Use the primary schedule after owner confirmation.
3. **Savings comparisons are inconsistent.** Pricing advertises $141 savings for a $75 combination package, apparently comparing twelve individual $18 classes. Against six $22 combination evenings, the saving is $57. These are different comparison bases. A $25 four-entry social pass saves $15 against four $10 admissions, not the displayed $30. Show the comparison basis and calculate values from package data.
4. **Average prices are rounded down.** $55/6 is approximately $9.17 per lesson; $75/12 is $6.25; $60/8 is $7.50. Display exact rounded currency or explicitly approximate figures.
5. **Combined-day social pricing differs.** Its flex pass is $30, while single-day social flex is $25. Preserve that distinction pending confirmation.
6. **Levels differ by page.** Homepage uses two broad groups; gala names three levels. Verify the actual regular-class group structure.
7. **Flex labels conflict with policy.** Avoid implying a four-week expiration where policy says non-expiring.
8. **Old promotions remain prominent.** Use explicit event years and archive status; separate special-event venues from weekly venues.
9. **Downloads are unverified.** Do not ship tracker/playlist buttons until actual files exist.
10. **Unestablished details.** Refunds, cancellations, taxes, accessibility, age limits, footwear advice, partner rotation, payment processing, legal policies, and instructor biographies were not established. Do not invent them.

Sources: product and article links in the sections above, especially [Pricing](https://vibesalsa.com/services/), [Thursday salsa](https://vibesalsa.com/product/salsa-classes-thursday/), and [Combined-day salsa](https://vibesalsa.com/product/salsa-classes-tue-thu/).

## 11. Suggested new-site organization — recommendation, not existing structure

Use a simple primary navigation: Classes & Schedule, Pricing, Events, About, Contact, plus a prominent registration action. Keep the blog accessible as a learning resource. The homepage can combine a concise introduction, weekly schedule, three offering cards, pricing preview, upcoming confirmed events, community introduction, FAQs, and contact details.

Suggested content records:

- Organization: name, contact channels, social links, short introduction.
- Venue: name, postal address, map destination, confirmed access details.
- Weekly session: weekday, venue, lesson times, social start, skill groups.
- Course cycle: explicit start/end dates and exceptions.
- Package: dance styles, valid weekdays, attendance count, price, currency, expiry rule, social inclusion, purchase destination.
- Event: explicit date/year, venue, artists, schedule, pass prices, publication/archive status.
- Article: title, slug, author, update date, summary, body, assets, functioning downloads.

Keep descriptions, pricing displays, checkout selections, and FAQ answers driven by these same records. Retain existing route paths or map redirects deliberately. Do not carry forward duplicated desktop/mobile text as separate visible sections. Existing agency credit is historical attribution, not proof that the agency built the replacement site.

## 12. Original starter copy — editorial suggestions for the new build

These are newly written drafts rather than extracted quotations. Review them with the owner alongside the factual records.

**Hero heading:** Your next dance night starts here.

**Hero supporting line:** Discover salsa, bachata, and a welcoming Ottawa dance community.

**Class introduction:** Pick a lesson, learn something new, and bring it onto the social floor.

**Package introduction:** Choose the commitment that fits your calendar: try an evening, keep things flexible, or join a full course cycle.

**Community introduction:** Make room in your week for music, movement, and new connections.

**Events introduction:** Explore special dance nights, guest workshops, and celebrations. Each event has its own schedule and admission options.

**Contact introduction:** Need help choosing a class or pass? Get in touch with the Vibe Salsa team.

**Useful FAQ topics:** attending without a partner; beginner suitability; choosing a skill group; what social admission includes; flex validity; course-cycle dates; venue selection. Populate answers from confirmed records rather than assumptions.

## 13. Handoff acceptance criteria

The resulting build should communicate what is offered, who it suits, when and where it happens, what each pass includes, and how to register. Every purchase CTA should resolve to the correct style/day/package. Past events must be visibly historical. Unconfirmed details should remain editable and unpublished rather than becoming fabricated facts. Contact and download controls must work. Pricing calculations must use a stated comparison basis. This brief supplies content and migration guidance; it does not certify current availability or prescribe a visual design.
