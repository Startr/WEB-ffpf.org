# TODO - FFPF.org Development Tasks

> **Convention**: sections below map to kanban columns. Inline source-code
> tags use the same vocabulary, so items stay cross-referenced between this
> file and the code. [TodoScope](https://github.com/Startr/TodoScope)
> generates `KANBAN.canvas` from this file and the inline tags; do not
> hand-edit it.
>
> | Column      | Section here                  | Inline tag |
> |-------------|-------------------------------|------------|
> | In Progress | `## High Priority`            | `FIXME:`   |
> | TODO        | `## Medium Priority`          | `TODO:`    |
> | Backlog     | `## Backlog`                  |            |
> | Bugs        | `## Bugs`                     | `BUG:`     |
> | Done        | `- [x]` items, `## Completed` | —          |
>
> Track each `DEPRECATED:` tag as a TODO item for removal at the stated
> version. Step owners: [MANUALLY] by hand, [WE] from the CLI, [EXTERNAL]
> the officers or another outside party. Long card text lives in
> `docs/board-dossiers.md`; shipped detail in `docs/completed-todos.md`.

## High Priority

- [ ] [SITE] **About page update and French reset** (Dr. D with Alexander, 2026-11-22): English first, then French twins of the English pages with the same design and photos
  - [x] [WE] `/about-us/` history: the work began in India in 1988, the Foundation was established in 1993 (answers the founding-year question in the 2026-11-20 review)
  - [x] [WE] `/about-us/` figure: the camps have treated over 250,000 patients to date (2026), with the Eye Foundation of America, CRHP, GCAM and FFPT; replaces "60,000"
  - [x] [WE] `/about-us/` partnerships, before the board: Old Brewery Mission (since September 2025, up to 1,000 meals a month, volunteer doctors and nurses) and Generations Foundation (since September 2026, school breakfasts)
  - [x] [WE] French pages off the site: `src/fr/` (61 files), the menu's "Français" link and 14 in-page links; `/fr/*` goes to the English twin with a 302 in `src/_redirects` until the new French is up
  - [ ] [MANUALLY] Read the new English on `/about-us/`, then commit and push
  - [ ] [WE] Proofread the rest of the English pages
  - [ ] [WE] French twins of the English pages; a fluent reviewer reads them before they publish; then drop the 302s and restore the "Français" link
  - [ ] [WE] A page for each partner, linked from `/about-us/`: Eye Foundation of America, CRHP, GCAM, FFPT, Old Brewery Mission, Generations Foundation
  - [ ] [EXTERNAL] What GCAM stands for, and each new partner's leave to show its logo (Stakeholder: Dr. D)

### 27th Annual Dinner, 14 November 2026

- [ ] [MIXED] **All nine sign-ups approved for the stage** (Alexander, 2026-11-14): status set in PocketBase on gala day; officer sign-off and the public list still to follow
  - [x] [WE] `new` → `approved` with a `staff_notes` line, on Alexander's "Record now": Vinesh Saxena (Gold), Dr. Georges Sioufi, BMW Laval, Clinique PPE + Clinique Paro Prostho Excellence (Silver); all nine `consent_display=true` (2026-11-14 ~13:20)
  - [x] [WE] On stage: 8 sponsors (the two Clinique forms are one sponsor) in the side-panel loops of the gala deck; see `OPS-Sage/runsheets/ffpf-gala-2026-11-14.md`
  - [ ] [EXTERNAL] Dr. D signs off the five as officer (Stakeholder: Dr. D)
  - [ ] [MANUALLY] Merge the two Clinique records, or mark one as the duplicate
  - [ ] [WE] Public list: `scripts/sponsors-pull.mjs`, then build; [MANUALLY] Alexander commits and pushes
  - [x] [WE] Sponsor dashboard refreshed from PocketBase: nine approvals logged to `followup_events` (Studio session, 2026-11-14 19:40 UTC)
  - [ ] [MANUALLY] On the Studio: Alexander's yes for the dashboard notes (Clinique pair as one sponsor; officer sign-off owed). Until then it counts 9 sign-ups, $6,500; the real figure is 8 sponsors, $6,000
- [ ] [MIXED] **Square vs PocketBase payments** (Alexander, 2026-11-14): a sponsor reports a Square receipt, yet every sign-up shows `paid=false`; reconcile after the gala
  - [ ] [WE] List Square payments for the Gold and Silver links since 2026-11-01; match them to sign-ups by organisation
  - [ ] [MANUALLY] Alexander confirms each match; then `paid` and `payment_ref` are set in PocketBase

- [ ] [SITE] **Sponsor page and sign-ups for the 27th Annual Dinner** (Alexander, 2026-10-22): a landing page with the Gold and Silver tiers and a sign-up form (name, organisation, contact, tier, logo); approved sponsors feed the "Website recognition" the flyer promises
  - [x] [EXTERNAL] Vinod approved it as items 13 and 14 (2026-10-23); deadline 7 Nov in Alexander's reply
  - [x] [MANUALLY] Store: FFPF's own PocketBase at `pb.ffpf.org` takes the sign-ups; sponsor assets (logos, stage files) and the sponsor and ticket lists are collected into next.startr.cloud, account `ffpf`, folder `Gala 2026/`; Square for payment (Alexander, 2026-10-25/26)
  - [x] [WE] `pb/` (migrations, hooks; image pinned by digest), tested locally: guards, deadline, protected files, CORS (2026-10-25)
  - [x] [WE] `/sponsors/` and `/fr/commanditaires/` from `src/_data/dinner2026.js`; upload tested against a local PocketBase; linked from `/2026/` and Get Involved (2026-10-25)
  - [x] [MANUALLY] Cloudflare token limited to the ffpf.org zone in the stub `cloudflare-ffpf-dns` (Agents-edit; scope in its notes), so agents manage FFPF DNS (Alexander, 2026-11-01); token active and reaches the zone (checked 2026-11-01)
  - [x] [WE] DNS `pb` in the ffpf.org zone (proxied), set by `cr-deploy ensure` with that token (2026-11-01)
  - [x] [WE] Nextcloud agent accounts `ffpf` and `lamarr` on next.startr.cloud, group `agent` only; app passwords `nextcloud-ffpf-app-password` and `nextcloud-lamarr-app-password` in Agents-edit, CalDAV 207 by name; calendar "FFPF" (admin's) shared to `ffpf` with edit (2026-10-28)
  - [x] [WE] Deploy `ffpf-pb` (OPS-Sage `deploy/ffpf-pb.yaml`): version 1 on openco2, `/api/health` 200 through Cloudflare, CORS allows ffpf.org, public reads refused (2026-11-01, on Alexander's command)
    - [x] [WE] Found 2026-11-01: `/sponsors/` already answers 200 and its form posts to `pb.ffpf.org`, which had no DNS record until this deploy
    - [x] [MANUALLY] The captain's token had expired: password in the stub `caprover-captain-01` (Agents-edit); logged in through it, all three nodes ready (2026-11-01)
    - [x] [WE] Two test sign-ups through the live form, one with a logo and a stage file; both rows stay with status `test`, which `ffpf-sync` skips; delete them by hand if wanted (2026-11-01)
  - [x] [WE] `ffpf-sync` worker into Nextcloud `Gala 2026/`: running every 5 minutes; first clean pass 2026-11-01 14:09Z, 0 sponsors, test rows skipped
  - [ ] [WE] Read-only share links for the officers on `Gala 2026/`
  - [ ] [WE] Recognition: `scripts/sponsors-pull.mjs` as sponsors are approved; the last run after 12 Nov
    - [x] [EXTERNAL] Dr. D (officer) and Alexander (board member) approved the first four by phone (2026-11-10); [WE] status and a staff note set in PocketBase, two public names tidied on Alexander's word; first run pushed: 3 Gold logos, 1 Silver by name
- [ ] [MIXED] **Sign-ups open to Thursday 12 November, 23:59 Montreal** (Dr. D with Alexander, 2026-11-07): many who said they would sponsor had not signed up by 7 Nov; Alexander follows up with them in Montreal from Tuesday 10 Nov
  - [x] [WE] Checked 2026-11-07: PocketBase's logs (5 days kept) show no refused sign-up, and every upload so far reached Nextcloud byte for byte
  - [x] [WE] Live rule: PocketBase's create rule moved to `2026-11-13 04:59:59Z` through the admin API (2026-11-07); `pb/pb_migrations/004_deadline_12_nov.js` sets the same on the next deploy
  - [x] [WE] Site: `closesAt`, the deadline note and closed text in both languages, Get Involved and the flyer strings say 12 November; built, checked headless at 390px and 1280px in both languages (2026-11-07; pushed 2026-11-10). Sign-off #2's flyer proofs still say 7 November
  - [x] [WE] Committed and pushed on Alexander's go (2026-11-10). The live form had hidden itself from 7 Nov 23:59 Montreal until this deploy; the last sign-up before it came on 6 Nov
  - [x] [WE] Follow-up dashboard, local and outside git because it holds contacts: `~/Documents/ffpf/gala-2026-sponsors/` (README there). Alexander's WhatsApp list cross-referenced: 3 of 10 pledges signed up, 7 open (2026-11-10)
    - [x] [WE] Logs every follow-up to PocketBase: `followup_pledges` and `followup_events`, superusers only, created live through the admin API; `pb/pb_migrations/005_followups.js` sets the same on the next deploy (2026-11-10)
    - [x] [WE] Remote through a quick tunnel, with personal sign-in links for Alexander, Vinod Dargan, Dr. D and Izzy in `bw:ffpf-sponsor-dash-links`; each card has a "Who follows up" owner (2026-11-10)
  - [x] [WE] `ffpf-pb-backup` daily through 14 Nov: `UNTIL` 20261114 in OPS-Sage `deploy/ffpf-pb-backup.yaml`, applied with `cr-deploy ensure` (2026-11-07)
  - [ ] [EXTERNAL] A fluent reviewer checks the French dates
  - [ ] [MANUALLY] WhatsApp to Dr. D: sponsor pages, pay links, the sign-off #3 link; he sends Alexander the names to follow up
- [ ] [SITE] **Image sizes flag, never block** (Alexander, 2026-11-07): a logo or stage image outside the sizes no longer stops the form; a line in the sign-up's notes names the file and its pixels, so FFPF asks for a better one
  - [x] [WE] `src/assets/js/sponsor-form.js`, against a stubbed PocketBase in headless Chrome: a 400 px logo and a 4000 px photo go through with a line each; right-sized files add none; 1,990 characters of notes stay whole (2026-11-07; pushed 2026-11-10)
- [ ] [MIXED] **Pay pages**, so everything can go live before Square is ready (Alexander, 2026-11-01): `/sponsors/pay/<tier>/` and `/fr/commanditaires/paiement/<tier>/`; setting a tier's `square` turns its page into a redirect
  - [x] [WE] Pages built for open tiers in English and French, thank-you step points at them; redirect tested locally with a fake link; checked at 390px and desktop (2026-11-01, uncommitted)
  - [ ] [EXTERNAL] Dr. D or Vinod backs the stub copy, and a fluent reviewer checks the French (live before backing, Alexander, 2026-11-01)
  - [x] [WE] Committed and pushed as `4b984cc` on Alexander's "get this live" (2026-11-01); checked on the live site: the thank-you step links to the pay page, which answers with `noindex`
  - [x] [WE] The thank-you button reads "See payment details" while a tier has no Square link, and "Pay by card now" once it does (Alexander, 2026-11-01; `8afbc3a`)
- [ ] [MIXED] **Upload rules** (Alexander, 2026-11-01): still images PNG, JPEG or SVG only, at a set resolution; video as a direct YouTube link or a small uploaded file; say plainly that video plays without sound
  - [x] [WE] Form, copy in both languages, PocketBase migration and hook; 18 server cases pass on a throwaway local PocketBase, and the browser checks pass in both languages, with no overflow at 390px (2026-11-01, uncommitted)
  - [x] [MANUALLY] Sizes (Alexander, 2026-11-01): stage images sit either side of the presentation, so square is recommended, from 1080 × 1080 to 2160 × 2160; logos at least 1000 px wide; uploaded video up to 20 MB (`uploads` in `src/_data/dinner2026.js`)
  - [ ] [EXTERNAL] Dr. D or Vinod backs the live hints after the push, and a fluent reviewer checks the French (Alexander, 2026-11-01: live first, then the text to Dr. D)
  - [x] [WE] Live in the form with `4b984cc` (2026-11-01); browser checks passed on the live build
  - [x] [MANUALLY] Alexander deployed `ffpf-pb` version 2 from a terminal, so PocketBase enforces the file types and YouTube links too (2026-11-01). Backup `ffpf-pb-20261101T140040Z` was taken first
- [ ] [MIXED] **Sign-off #3** (Alexander, 2026-11-01): Dr. D agreed by phone; this records it, with Alexander as second board member. `OPS-Sage/tools/signoff/forms/ffpf-2026-11/`, 3 phone pages, items 1–4: Square handover, card payments, payment wording, file rules
  - [x] [MANUALLY] Alexander approved the wording (2026-11-01)
  - [x] [WE] DocuSeal template 15, fields checked in the builder; submission 31 created, links only, nothing sent (2026-11-01)
  - [x] [WE] Link emailed to Dr. D on Alexander's yes, through Resend as "Alexander Somma via Sage.is AI", cc and reply-to `asomma@sage.is` (message `01a1980b-1600-794a-98bc-c2e152f18662`, 2026-11-01)
  - [ ] [MANUALLY] Alexander sends the same link by WhatsApp, if not done
  - [ ] [EXTERNAL] Dr. D signs, then Alexander
- [ ] [MIXED] **Square**: Dr. D passes the single seat to Alexander (asked 2026-10-25, Resend `01a17235…`; Dr. D's answer 2026-10-27)
  - [x] [MANUALLY] Alexander signed in with Dr. D's code (2026-11-01): this Mac is trusted for 90 days, Alexander's personal Bitwarden generates the two-step codes, and an encrypted two-step key is the fallback
  - [x] [EXTERNAL] Alexander holds the password and the authenticator from Dr. D (2026-10-28)
  - [ ] [MANUALLY] Two-step login with Dr. D on hand, moved to 2026-11-01 at 13:40 Azores, 09:40 Montreal, on Dr. D's callback (daily backlog and FFPF calendar)
    - [ ] Dr. D relays the code; Alexander then changes the password and moves 2FA to his own phone in the same sitting
    - [ ] The login goes in the stub `square-ffpf` in Agents-edit (Alexander, 2026-11-01, replacing "own vault only"); agents never sign in with it
  - [ ] [MANUALLY] Alexander checks Account & Settings: owner identity, receipts' sender address
    - [x] [MANUALLY] The linked bank account is FFPF's (Alexander, 2026-11-01)
    - [x] [WE] Receipts show the name "Freedom From Poverty Foundation" and the FFPF logo (2026-11-01)
  - [x] [WE] Payment links in the Square dashboard, through Alexander's signed-in Chrome (2026-11-01): Gold $1,000 `https://square.link/u/3yotYwyz`, Silver $500 `https://square.link/u/erasNzfA`; "Take a payment", CAD, tipping off, "Sponsor: organisation" required
    - [x] [WE] Researched 2026-11-01: no API key needed. Dashboard links are reusable, while API links are single-use. Use the "Collect a payment" type, because Canadian donation links stop at $999
    - [x] [WE] Both rendered in a headless browser with no sign-in: CAD, no tax line. The account shows "No sales taxes exist" and "Not collecting" for domestic non-physical sales, with a Canada-wide tax enrollment active (2026-11-01)
    - [x] [MANUALLY] Open each live link and confirm it shows CAD and no tax: sales taxes come from the account's settings, with no per-link control, and sign-off #3 item 2 says no tax is added (Alexander: "links look good", 2026-11-01)
    - [x] [EXTERNAL] Dr. D confirmed, and the links go live before sign-off #3 is signed (Dr. D with Alexander, 2026-11-01)
    - [ ] [MANUALLY] Presenting $5,000, once sign-off #2 item 5 is approved
  - [ ] [MANUALLY] Delete the unused stub `square-ffpf-links` (Agents-edit): the links go straight into the site
  - [x] [WE] Committed and pushed `src/_data/dinner2026.js` on Alexander's go (`613666f`, 2026-11-01)
  - [x] _Live: all four pay pages reach the right Square checkout and Presenting's pay page answers 404; no real payment has run yet (2026-11-01). Archived → docs/completed-todos.md._
  - [ ] Later, only with webhooks: developer app `ffpf-sponsors`, token and signature key in the `square-ffpf` stub (fields `application-id`, `access-token`, `signature-key`), used through `sage-secret run`
- [ ] [MIXED] **Stage showings tripled** (Alexander, 2026-11-01): Gold 12 (was 4), Silver 6 (was 2), the Presenting proposal 18 (was 6); announcements stay 4 and 2, and stage files stay at 4 per sponsor
  - [x] [WE] Table and upload hint live on `/sponsors/` and `/fr/commanditaires/` (`c16edb7`, 2026-11-01)
  - [x] [WE] Sign-off #2 redrafted, not yet on DocuSeal: new proofs, item 5, and a new item 12 saying the numbers changed and the new ones are right, as Alexander asked (measured clean, 5 pages)
  - [x] [MANUALLY] Alexander approved that wording (2026-11-01); [WE] DocuSeal template 17 replaces 16, fields checked in the builder; submission 33 created, links only, nothing sent. Template 16 and submission 32 show the old numbers, so they stay unsent
  - [ ] [EXTERNAL] Dr. D approves item 12 of sign-off #2 (Stakeholder: Dr. D)
- [ ] [MIXED] **Sign-off #2: dinner flyers, sponsors and tickets** (Alexander, 2026-10-26): `OPS-Sage/tools/signoff/forms/ffpf-2026-11b/`, now DocuSeal template 17, submission 33; Dr. D signs as officer, then Alexander
  - [x] [WE] Flyers in English and French (`docs/flyers/dinner-2026/`, `bun docs/flyers/dinner-2026/build.ts`): PNG and Letter PDF, QR codes decode to the pages (2026-10-25)
  - [x] [WE] Sign-off #2 (wording approved by Alexander, 2026-10-26): DocuSeal template 14, phone format (5 pages, 0.5 MB), items 1–11; French reviewer proposed: Isabelle Plante; "Why sponsor" proposed as "India and Canada"; the unsent v1 (template 13, submission 30) archived, not deleted
  - [x] [MANUALLY] Officer for sign-off #2: Dr. D, after sign-off #3 (Alexander, 2026-11-01); `/sponsors/` verified live
  - [x] [WE] Updated after a review against the live site and sign-off #3: `OPS-Sage/tools/signoff/forms/ffpf-2026-11b/`, 5 phone pages, 19 verified changes, both proofs rebuilt with "video or images" (2026-11-01)
    - Alexander's answers (2026-11-01): hosting is donated, with no charge to FFPF and no board approval needed, because the work would not happen otherwise and no one else has offered (AGENTS.md updated); any tax receipt for its costs is the board's call later; a sponsor goes public once an officer and a board member approve it; the flyer and table say "video or images"
  - [x] [MANUALLY] Alexander approved the update (2026-11-01); [WE] DocuSeal template 16 replaces 14, fields checked in the builder; submission 32 created, links only, nothing sent
  - [ ] [MANUALLY] Alexander approves the message that carries the link; then [WE] it goes out
  - [ ] [EXTERNAL] Dr. D signs sign-off #2, then Alexander (Stakeholder: Dr. D)
  - [ ] [WE] Once approved: "video or images" in `src/_data/dinner2026.js`, which changes the live sponsor table; a fluent review of the French line
  - [ ] [WE] Flyers on `/sponsors/` (block built, off until files exist): `PUBLISH=en bun docs/flyers/dinner-2026/build.ts` after items 1, 3, 4; `fr` after item 2 and the fluent review
  - [ ] [MANUALLY] Ticket form: Alexander installs `pb/apps-script/tickets.gs` and runs the backfill, only after item 8 of sign-off #2 is approved
- [ ] [MIXED] **Gala night screen** (Alexander, 2026-11-14): decks, videos and sponsor panels on the hall's wide screen; run sheet `OPS-Sage/runsheets/ffpf-gala-2026-11-14.md`
  - [ ] [MANUALLY] Run of show, screen size and input, the designer's repo
  - [ ] [WE] Wide stage page at the real size, tested in the browser
- [ ] Donor Appreciation Dinner — 2026 Camp Thank-You Presentation
  - [ ] [EXTERNAL] Content & Media To Confirm (Stakeholder: Vinod / Dr. D)
  - [ ] Adding logo to
  - [ ] Obtain the patient's video testimony — confirm availability, length, quality
  - [ ] Confirm patient's name and permission to use his story publicly (record both outside git)
  - [ ] Obtain Archana 2-minute documentary preview — final cut ready?
  - [ ] Collect confirmed impact numbers from 2026 Jamkhed camps (surgeries, patients screened, procedures, follow-up plans)
  - [ ] Confirm list of volunteers who want individual name recognition at dinner
  - [ ] Confirm November 2026 benefit dinner date for closing slide
- [ ] [MIXED] Dinner Logistics & Materials (Stakeholder: Vinod)
  - [ ] Prepare camp sponsorship one-pagers or table cards ($12K/camp ask)
  - [ ] Test A/V setup for Archana documentary preview playback
  - [ ] Finalize presentation with confirmed content and review with Vinod

### Site and organisation

- [ ] [MIXED] **Adopt git flow** (Alexander, 2026-11-27): more people are joining web dev, so work moves to `develop` and `master` takes only releases, hotfixes and Decap edits
  - [x] [WE] Tagged the live site `v1.0.0` (`c0b43aa`); fast-forwarded `develop` (59 commits behind `master`) and pushed it (2026-11-27)
  - [x] [WE] Moved the 2026-11-22 work in progress off `master` to `feature/copy-files` (pushed, not merged)
  - [x] [WE] Makefile aligned with `/startr-init`: `help` first, `verify`, release and hotfix targets, `cms_sync`, `this_dev_env`, `things_clean` warning; `make verify` passes
  - [x] [WE] Pre-commit hook refuses commits on `master`; AGENTS.md "Branches and releases", README and `docs/DEVELOPMENT_WORKFLOW.md` describe the flow
  - [x] [MANUALLY] GitHub: `develop` is the default branch (Alexander, 2026-11-27)
  - [x] [MANUALLY] Raised `info-ffpf` to Maintain, so its Decap edits still publish; anyone else who edits through Decap needs Maintain too (Alexander, 2026-11-27)
  - [x] [WE] GitHub rulesets 28342131 (no force push or deletion on `master` and `develop`) and 28342132 (`master` refuses pushes below Maintain; bypass admin, maintain), on Alexander's word (2026-11-29)
  - [x] [WE] Revoked the pending admin invitation for `calroc`: no time to work on FFPF yet; re-invite later at the level he needs (Alexander, 2026-11-30)
  - [ ] [MANUALLY] Optional: Netlify branch deploy of `develop` as a staging preview (Netlify settings; agents never sign in)
  - [ ] [WE] Take upstream to `/startr-init`: read tags with `--list 'v*'`; end `hotfix_finish` on `develop`
  - [ ] [WE] Review `feature/copy-files` and land it in `develop`
- [ ] [WE] **Trial Sveltia CMS in place of Decap** (Alexander, 2026-11-27): a near drop-in for `src/admin/config.yml`, side-by-side English and French, and an editorial workflow that turns each edit into a pull request
  - [ ] [WE] On a feature branch: swap the CMS script, keep `config.yml`, test GitHub login first
  - [ ] [MANUALLY] Decide whether CMS edits go through pull requests into `master`; one-click AI translation stays a draft under the French review rule
- [x] [WE] **Triage Dependabot** (found 2026-11-27, cleared 2026-12-05): GitHub reported 98 alerts on the default branch (11 critical, 54 high, 32 moderate, 1 low); all build- or tool-time, none served to visitors
  - [x] [WE] npm (4): `npm audit fix` changed only `package-lock.json`; 0 vulnerabilities; built site identical, 0 of 945 files differ (2026-12-04)
  - [x] [WE] `Pipfile.lock` (43, `python-pptx` for decks) and `utils/Pipfile.lock` (51, import scripts) re-locked: Pillow 13.0.0, certifi 2026.11.20, urllib3 2.8.0, soupsieve 4.1.4; imports and `_unstylish.py` WebP conversion pass (2026-12-04)
  - [x] [WE] GitHub rescanned `develop`: 0 open alerts (2026-12-04)
  - [x] [WE] The decks' `Pipfile` (only `python-pptx`) stays in the repo, moved from the root to `communication/` so Netlify's build stops installing it (Alexander, 2026-12-05)
  - [x] [WE] Released `v1.0.2` (`87248ac`): `master` has the npm fix and the move; build output unchanged, 945 files (2026-12-05)

- [ ] [MIXED] **Officer review** (Alexander, 2026-10-20): the review's fixes went live with `6ef10aa` (2026-10-21) without a PR, so Dr. D or Vinod confirm them after the fact; sign-off through DocuSeal (`seal.startr.cloud`), links in Alexander's own email
  - [x] [WE] Layout (Alexander signs off): phone nav, sideways scroll, header and footer contrast, contact map, skip link, keyboard submenus, gala popup without JavaScript; checked at 390px and 1280px on a local build (2026-10-20)
  - [x] [WE] For officers: French "Donner" links, CRA number, French legal footer, "Frome", the president's name; `/src/` out of the build (2026-10-20)
  - [x] [WE] Patient pages restored: every patient shown has signed consent, a guardian's for minors, on file and available on request (Alexander, 2026-10-21)
  - [x] [EXTERNAL] Officers' ticket contacts on the 2018–2019 dinner pages: Remove (Vinod, 2026-10-23); removed from the four dinner articles, `/fr/feed/` and the same block on `/fr/simpliquer/` (2026-10-25); Dr. D's FFPF number stays, as on `/contact/`
  - [ ] [MANUALLY] Decide `/teamcanada2026/`: redirect to `/mission/` with a confirmed 2026 entry (recommended), or strip its placeholders
  - [ ] [MANUALLY] DocuSeal API token in the vault's Agents collection; DocuSeal mail relayed through Resend, never from the cluster's IP
  - [ ] [WE] Sign-off form (officer first, Alexander second), links without DocuSeal's own email; a test send to Alexander proves DocuSeal mail works
    - [x] [WE] Template 11 "FFPF officer confirmation 2026-10" (folder FFPF), 22 fields placed by API; test submission 28 to Alexander in both roles (2026-10-21)
    - [x] [WE] 2026-10-22: checked test submission 28 (`GET /api/submissions/28`): both links opened (Officer 2026-10-22 02:16 UTC, Second board member 2026-10-21 14:39 UTC), neither signed
    - [ ] [MANUALLY] Alexander signs step 2 of test 28 (step 1 signed 2026-10-24); whether DocuSeal holds step 2 until step 1 is still unproven, since step 2 was opened first
  - [x] [WE] Template 12 "FFPF officer confirmation 2026-10: fixes and dinner flyer" (2 pages, 34 fields: site fixes 1–8, flyer and sponsor items 9–14); submission 29 created, links only, nothing emailed (2026-10-22)
  - [x] [WE] Sent Vinod his private link on Alexander's word, through Resend as "Alexander Somma via Sage.is AI", cc and reply-to `asomma@sage.is` (message `01a164d5-977d-77f4-811a-cf3f6c3ba5c0`, 2026-10-22)
  - [x] [EXTERNAL] Vinod signed as Officer (2026-10-23 17:34 UTC) and Alexander as second board member (2026-10-25 06:44 UTC): items 1–7 approved, 8 Remove, 9 Le Châteaubriand, 10–14 approved, note on 14 "As discussed" (Vinod with Alexander, 2026-10-23)
- [ ] [EXTERNAL] **Credit Startr and Sage.is on the site** (Stakeholder: Board; planned, Alexander, 2026-10-20): the board decides, not Alexander's sign-off, because Alexander has an interest
- [ ] [MANUALLY] **Public-repo exposure** (found 2026-10-20): `Startr/WEB-ffpf.org` is public, and git history keeps every committed version unless it is rewritten
  - [ ] `communication/team_members.md` lists volunteers with arrival dates
  - [ ] `communication/donor-dinner-thankyou-2026.md` holds a placeholder for the patient's name: fill it outside git
  - [ ] [MANUALLY] Pick one: trim `team_members.md` to what the site shows and stay public, or make the repo private (Netlify and the CMS's GitHub backend work with a private repo; CMS editors then need repo access)
  - [ ] [MANUALLY] Decide whether the old versions in history need a rewrite
  - [ ] `WhatsApp Image 2026-10-12 at 21.53.04.jpeg` and `donor-dinner-thankyou-2026.pdf` are tracked at the repo root: check them for patient or donor details (found 2026-11-27)
- [ ] [SITE] **Fix site-wide metadata** (found 2026-10-20)
  - [x] `src/_data/metadata.js`: the title reads "Freedom Frome Poverty Foundation" (fixed on `feature/officer-review`)
  - [ ] `src/_data/metadata.js`: the author is an `example.com` placeholder
  - [x] `src/_includes/layouts/base/head.html`: each page now sets its own absolute canonical and og:url (on `feature/officer-review`)
- [ ] [SITE] **Content review fixes** (Alexander, 2026-11-20): the definite errors in `docs/reviews/2026-11-20-site-content-review.md`; English board correct, public email `info@ffpf.org`, past dinners kept as record but matched across languages
  - [x] [WE] Fixed the definite errors, built, checked at 390px and 1280px; marked resolved in the review: 39 fixed, 21 partly (2026-11-20)
  - [ ] [MANUALLY] Test `info@ffpf.org` from an outside address; the site already shows it
  - [x] [WE] Committed and pushed on Alexander's word ("signal me once it's live", 2026-11-20)
  - [ ] [EXTERNAL] Confirm the copy changes after the fact, as in the officer review: French board, public email (Stakeholder: Dr. D / Vinod)
  - [ ] [WE] Next: restore the 34 article bodies from `src/src/`, with the consent and contact checks the review lists
- [ ] **Questions for Board/Stakeholders**
  - [ ] Verify fundraising goal amount ($100,000?)
  - [ ] Request photos/bios for: Dr. Jane Doe placeholder, John Smith placeholder
  - [ ] Get photos of the 2026 location/hospital if available
  - [ ] Request "Aarav" story details and photo confirmation
  - [ ] Get confirmed list of 2026 volunteers
- [ ] [EXTERNAL] DBA Registration Verification (Stakeholder: Dr. D) #critical
  - [ ] "Freedom From Poverty Foundation" needs to be added as the english Name in Quebec
  - [ ] Initiate registration with Registraire des Entreprises du Québec
  - [ ] Update CanadaHelps and social media profiles (Alexander D. Somma)

## Medium Priority

- [ ] [SITE] **Safety assessment on a new `/resources/` page** (Alexander, 2026-12-09): from the draft `WEB-FFPF/tmp/safe.html`; published unlisted for the board meeting, public after copy approval
  - [x] [WE] Progress stays on the device: autosave every change and the place they were at, plus "Save to a file" and "Open a file" to move between devices; FFPF holds no personal data, no PocketBase or Gun (Alexander, 2026-12-09)
  - [x] [WE] Built on `feature/safety-assessment`: `src/resources/index.njk`, `src/resources/safety-assessment/index.njk`, `src/assets/js/safety-assessment.js`; `theme: true`, `ui.js` props and the kit's `--good-bg`/`--warn-bg`/`--bad-bg`, no classes or hex; the draft's broken second `<script>` dropped
  - [x] [WE] Unlisted: `noindex: true` front matter (new switch in `base/head.html`), `/resources/*` noindex in `src/_headers`, no menu link; marked "Draft for the board's review"
  - [x] [WE] Checked 2026-12-09 in headless Chrome: 36 lines and 7 rooms render; answers survive a reload; "Go to where I left off" lands on the last item; report and "Clear everything" work; no page errors; 390px and 1280px look like `/sponsors/`
  - [x] [WE] Released `v1.1.0` (`5ea4911`), live and unlisted 2026-12-09: both pages 200 with `X-Robots-Tag: noindex, nofollow` and the noindex meta; the rest of the site unchanged (948 files)
  - [ ] [EXTERNAL] Copy approval before going public: Dr. D or Vinod with a second board member. The checklist is the HOMES Multi-disciplinary Hoarding Risk Assessment (Bratiotis et al.) and the anchors paraphrase the Clutter Image Rating (Frost, Steketee & Tolin): credit both, and check permission to publish
  - [ ] [WE] On approval: drop the noindex (front matter and `src/_headers`), drop the draft banners, link `/resources/` from the menu
  - [ ] [EXTERNAL] French version after a fluent reviewer reads it
  - [ ] [WE] Site-wide, seen while checking: at 390px the header's menu row is wider than the screen in headless Chrome (also on `/sponsors/`); check on a real phone

- [ ] [EXTERNAL] CanadaHelps Portal (Stakeholder: Dr. D)
  - [ ] Upload logo files (PNG, SVG, JPG formats)
  - [ ] Create donation designations: Greatest Needs, Surgery Camps 2026, Montreal Food Aid 2026
  - [ ] Draft receipt thank-you message templates
  - [x] Test donation flow (small test transaction)
  - [ ] Configure recurring donation option

- [ ] [EXTERNAL] Social Media Campaign Phase 1 (Stakeholder: Board)
  - [ ] Create "Meet the Team" content (3-4 posts/week)
  - [ ] Develop teaser videos about camp location and need
  - [ ] Schedule posts across Facebook/Instagram
  - [ ] Track engagement and adjust strategy

- [ ] [EXTERNAL] Email Campaign Setup (Stakeholder: Dr. D)
  - [ ] Draft camp announcement email to existing subscribers
  - [ ] Create email templates for campaign phases
  - [ ] Set up newsletter modal email capture
  - [ ] Test double opt-in process

- [ ] [SITE] French Translation Correction (Alexander D. Somma)
  - [ ] Audit all French pages (/fr/ directories)
  - [ ] Correct organization name to "La Fondation de la Libération de la Pauvreté Inc."
  - [ ] Review key term translations for accuracy
  - [ ] Update donation page in French

- [ ] [WE] **TodoScope alignment** (Alexander, 2026-11-02): this file now follows the TodoScope convention; what remains
  - [x] `.todoscope-exclude.csv`: build output, vendored and legacy code, media folders (Alexander, 2026-11-02)
  - [x] Convention header, a `## Bugs` column, and the 27th Annual Dinner split into one card per effort (2026-11-02)
  - [x] Register pass: no open line over 350 characters; originals in `docs/board-dossiers.md` and `docs/completed-todos.md` (2026-11-02)
  - [ ] [MANUALLY] Scan the repo in TodoScope and check the columns, cards and checklists
  - [ ] [WE] Move inline source tags to `TODO:`, `FIXME:` and `BUG:`, working from the scanner's list
  - [ ] [WE] Review `.todoscope-exclude.csv` after the first scan
  - [ ] [WE] Regenerate `KANBAN.canvas` from TodoScope (last committed 2026-08-17); never edit it by hand
  - [ ] [MANUALLY] Finish or drop the cut-off line "Adding logo to" on the dinner presentation card

## Backlog

### [CSS] startr.style Improvements

- [ ] **The new look** (Alexander, 2026-10-20): ffpf on startr.style 1.5.0 like Trellis, with Tony's header wash, glass, glow and motion, plus Startr Swap; FFPF red, grey and logos kept; branch `feature/restyle`, stacked on the officer review
  - [x] [WE] Drafts in Tony's draft format, on paper (2026-10-20): source in `docs/design-drafts/`, published unlisted at `/drafts/` (noindex); home, about-us, mission, get-involved, French home, article
  - [ ] [MANUALLY] Alexander picks; Tony refines on a branch and opens a PR
  - [ ] [WE] Copy the kit, fonts and Swap 1.1 into `src/assets/` with sha256 pins and a `kit:check` gate; theme tokens in `src/assets/theme/ffpf.css`
  - [ ] [WE] Components in `src/_includes/ui.njk`; retire the `<style>` blocks, classes, WOW.js, animate.css and Font Awesome
  - [ ] [WE] Before/after sheet; [EXTERNAL] Dr. D or Vinod sign "the new look", with a second board member

- [ ] **Add CSS Optimization to Build Pipeline**:
  - [ ] Improve performance with critical CSS and minification
  - [ ] Integrate cssnano for autoprefixing and minification
  - [ ] Add critical CSS extraction for above-the-fold content
  - [ ] Update netlify.toml for build optimization
  - [ ] Test load times and performance improvements

## Bugs

_No known bugs. Flag defects in source with `BUG:` tags, or add a card here._

## Completed

> Completed cards move to `docs/completed-todos.md` from time to time.

- [x] [SITE] **Agent rules** (Alexander, 2026-10-20): `AGENTS.md`, loaded by `CLAUDE.md`: who approves what, the public-repo rules, names and numbers, and how agents and Sage.is team members work here

- [x] [MIXED] Professional Contact Details (Alexander D. Somma)
  - [x] Update Contact Us page with: Freedom From Poverty Foundation, 1333 Stravinski Avenue, Brossard, QC J4X 2C5
  - [x] Add business hours and primary contact email/phone
  - [x] Update footer contact info on all pages
  - [x] Verify consistency across all pages

- [x] [SITE] Legal Footer Implementation (Alexander D. Somma)
  - [x] Verify CRA Registration # with CRA public registry: 892570938RR0001
  - [x] Add footer to all pages: "La Fondation de la Libération de la Pauvreté Inc. | CRA Registration #: 892570938RR0001"
  - [x] Test footer visibility on homepage and key pages
  - [x] Commit changes

- [x] [SITE] Functional Call-to-Action Buttons
  - [x] Link "Sponsor A Surgical Camp" → ffpf.org/donate with support note
  - [x] Link "Sponsor A Dental Camp" → ffpf.org/donate with support note
  - [x] Test all donation button links end-to-end
  - [x] Verify CanadaHelps integration

- [x] [SITE] Create Communication Folder and Drafts
  - [x] Create communication/ folder in root
  - [x] Add email campaign draft files
  - [x] Add social media content drafts
  - [x] Organize drafts by task and stakeholder
  - [x] Update external tasks to reference drafts

- [x] [SITE] Draft Donor Dinner Presentation (Alexander D. Somma)
  - [x] Create `communication/donor-dinner-thankyou-2026.md`
  - [x] Structure 10-slide arc: patient story → thank-you → numbers → Archana preview → volunteers → ask → November bridge
  - [x] Write detailed speaker notes with timing cues (15 min total)
  - [x] Add suggested visuals table

- [x] Admin Links Collection (August 2025)
  - [x] Create Linktree-style admin collection for 2025 page links
  - [x] Design admin collection schema for links management
  - [x] Update admin config.yml with new "links" collection
  - [x] Create data structure for links with title, URL, icon, and order
  - [x] Install js-yaml dependency for YAML parsing
  - [x] Test data loading and admin interface
  - [x] Document staff process for managing links

- [x] Team Canada 2026 — Completed Subtasks
  - [x] Confirm start/end dates and timezones: Feb 1 7am IST start
  - [x] Verify actual number of days/hours for the countdown check
