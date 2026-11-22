# ffpf.org content review: 20 November 2026

For the FFPF board and the people fixing the site.
Prepared by Sage.is AI for Alexander Somma, director.

**What was checked.** All 127 public pages, built from `master` at `371e83b`, which is what ffpf.org serves today (six pages spot-checked live on 2026-11-20). Each page's text was compared with its English or French twin, with the other pages that state the same facts, and with `AGENTS.md`. Every link and image inside the site was tested. A second, independent pass then tried to disprove all 165 items. About 120 held as written, two were dropped, and the rest were corrected or re-rated. What survived is below.

**What was not checked.** Layout on phone and desktop, links to other sites (YouTube, Google Drive, CanadaHelps), and facts against FFPF's own records. Where two pages disagree, this review says so but cannot say which is right: those items are in "Questions for the board". The French text still needs a fluent reviewer (AGENTS.md: "machine translation is a draft").

**Decided on 2026-11-20.** Alexander answered three points after the first draft, and the items below follow his answers:

- The English board on `/about-us/` is correct. The French page copies it.
- The public contact email is `info@ffpf.org`, on every page that shows an email.
- Past dinners are a historic record. Their dates and prices stay as they were, but each page must match its twin in the other language. 2026 is this year, so the 27th dinner pages are current, not stale.

**Resolved on 2026-11-20.** The definite errors were fixed the same day. 39 items are ticked and 21 are marked "Partly fixed". In short:

- `/fr/a-propos/`: the current board from `/about-us/`, no TODO notes, no hidden second copy, CRHP spelled right.
- `info@ffpf.org` replaces the broken and personal addresses on `/contact/`, `/fr/nous-joindre/`, `/fr/simpliquer/` and `/get-involved/`.
- `/fr/simpliquer/` shows the current dinner (150 $) and links to `/fr/commanditaires/`.
- The CRA number and legal name are right on every French page.
- The 34 article titles read as text, not "[object Object]".
- Broken links visitors can click fell from 61 to 6. The 6 left are five missing 2019 screenshots on a patient page and one link that now redirects.
- `/donner` and `/fr/donner/` lead to `/donate`. The blank CanadaHelps copies, the test page, the test posts, the empty pages, the old home-page copies and `/fr/feed/` are gone, and their addresses redirect.
- Search-engine tags on the French home, `/fr/nous-joindre/`, `/fr/covid-19/` and the five copies of the old French home now point to the real pages.
- Text fixes: "20024", the DeepL credit, the French editing note, "février 2022", "early 2021", the French inside `/mission/`, "tbureated", the "English video coming soon" and "An english message will follow" notes, and the sponsor deadline on `/get-involved/`.

Still open: the 34 article bodies, the French page frames, the missing French camps and dinner pages, `/teamcanada2026/`, the patient-appeal format, everything that needs a fluent French reviewer, and the questions below.

**Severity.** **High**: wrong fact or person, blank or broken page, placeholder or test content shown to visitors, personal data. **Med**: stale or contradictory content, broken links, missing translation, search-engine errors. **Low**: spelling, grammar, style.

---

## Fix first

- [x] **High**: `/fr/a-propos/` shows an out-of-date board, as it stood before August 2024. Copy the English board, which is correct (details in §2). *Fixed 2026-11-20.*
- [x] **High**: `/fr/a-propos/` shows "TODO" notes to visitors and prints the whole page twice. *Fixed 2026-11-20.*
- [ ] **High**: 34 news articles (17 English, 17 French) have no article text at all, only a WordPress feed line, and their title reads "[object Object]" (list in §4). *Partly fixed 2026-11-20: the titles are fixed; the article text is still to restore.*
- [ ] **High**: `/teamcanada2026/` shows "[INSERT GOAL]", placeholder team members, a placeholder patient story and fundraising figures with no source.
- [x] **High**: The contact email cannot be read or clicked on `/contact/`, `/fr/nous-joindre/` and `/fr/simpliquer/`. Visitors see "[email protected]", and the link returns 404 on the live site. Show `info@ffpf.org` instead. *Fixed 2026-11-20.*
- [x] **High**: Five French pages show a wrong CRA number, "89257 0938 RR001", without the legal name (§1). *Fixed 2026-11-20.*
- [x] **High**: `/fr/simpliquer/`, the French twin of `/get-involved/`, advertises a dinner on "14 novembre 2020" at "125 $" a ticket. That dinner was deferred because of Covid, as both 2020 posts say. English shows the current dinner at $150. *Fixed 2026-11-20.*
- [x] **High**: `/fr/donner/` is a blank page copied from CanadaHelps, tracking tag included. `/donner`, linked from 7 French pages, is a 404. *Fixed 2026-11-20.*
- [ ] **High**: Test and empty pages are public: `/our_test_page/`, three English CMS test posts, 11 empty pages, and two stubs (§5). *Partly fixed 2026-11-20: the test page, test posts and empty pages are gone; the two stubs wait for a decision.*
- [ ] **High**: Patient appeals appear as "$ 1.00" shop products. The five `/sponsorship/<name>/` pages have an "Add to cart" button that does nothing, and 6 shop-style listings repeat the prices (§5). Consent is on file (2026-10-21), so the problem is the format, not the pages themselves.
- [x] **Med**: The French home page tells search engines that its real address is `/sponsorship-tag/surgery/`, an English leftover page from the old WordPress site. *Fixed 2026-11-20.*
- [ ] **Med**: `/fr/mission/` stops at 2023, and its "upcoming mission" is February 2024.
- [ ] **Med**: This year's dinner is missing in French. `/2025/` and `/2026/` have no French version, and `/fr/home-fr/` says nothing about the 27th dinner (§1).
- [ ] **Med**: Three founding years appear: 1987, 1988 and 1993 (see Questions).

---

## 1. Problems that repeat across many pages

- [ ] **Med: French pages use three different page frames.**
  - The old WordPress frame is used on `/fr/home-fr/`, `/fr/mission/`, `/fr/simpliquer/`, `/fr/nous-joindre/`, `/fr/parrainage/`, `/fr/covid-19/` and the leftover pages. It has a French menu, an English "Select Page" label, a logo that links to the English `/sponsorship-tag/surgery/`, and a footer with no address and no Instagram link.
  - The new site frame is used on every single French article, `/fr/commanditaires/` and its payment pages. These pages show the **English** menu and footer ("Contact Us", "Follow us on Facebook", "Donate"), and the language button says "Français" on a page that is already French. The French articles also declare `lang="en"`.
  - Both frames at once appear on `/fr/a-propos/`, the 9 French monthly archives and the two French dinner articles: English menu, French menu and two footers.
- [ ] **Med: The language buttons don't lead to the same page in the other language.** *Partly fixed 2026-11-20: the French home's "English" now goes to `/`, and the May 2018 archive's "Français" to its French archive.*
  - The "Français" button in the header of every English page goes to the French home page.
  - 14 English pages also carry an old in-page "Français" link. 10 of them reach the French twin, 3 go to `/fr`, and `/article/2018/05/` goes to `/fr/sponsorship-tag/surgery/`.
  - The French home page's "English" goes to `/get-involved`.
  - Some French archive entries link to `/fr` instead of the article.
- [x] **High: A wrong CRA number appears with no legal name** ("BN/Registration#89257 0938 RR001", one zero short) on `/fr/parrainage/`, `/fr/sponsorship-tag/burn/`, `/fr/sponsorship-tag/heal/`, `/fr/sponsorship-tag/surgery/` and `/fr/sponsorship-category/surgery/`. The correct number is 892570938RR0001. *Fixed 2026-11-20.*
- [ ] **Med: The organisation's French name appears in at least six versions**: "La fondation Libération de la pauvreté", "Fondation pour la libération de la pauvreté", "FONDATION LIBERTÉ DE LA PAUVRETÉ", "Fondation LIBÉRATION DE LA PAUVRETÉ", "Fondation Freedom from Poverty" and "La Freedom from Poverty Foundation". The legal name is "La Fondation de la Libération de la Pauvreté Inc." This is the open card "French Translation Correction" in `TODO.md`.
- [x] **High: "[object Object]" is the browser-tab and share-preview title on 34 article pages.** The stored titles are WordPress feed titles ("Comments on: …", "Commentaires sur : …"). The ": " inside them makes the title field load as an object rather than as text. *Fixed 2026-11-20.*
- [ ] **Med: French pages on the new frame send English search and share details**: the English description and `og:locale en_US`. `/fr/a-propos/` sends two conflicting sets.
- [x] **Med: Archive sidebars link to pages that don't exist.** *Fixed 2026-11-20.* The 8 February post now lives at `/article/2024/02/08/feb-8-2024/`, and its old address redirects there.
  - 26 English pages link to `/article/2024/02/08/feb-8-2024/`; the post's address is really `/article/2024/02/08/janila-2024-02-09-09_52_28-2/`.
  - 12 French pages link to `/fr/article/2024/02/06/mission-ffpf-2023-jour-3/` (the real address says 2024).
  - "FFPF Mission Jour 5 2024" links to `/fr`, and the French "Archives" links go to the English archives.
- [ ] **Med: Dinner pages that don't match their twin.** Each dinner was compared with its twin: 2018, 2019, 2020 (deferred), 2022, 2023 and 2026. Every pair agrees on date, venue and ticket price ($125 from 2018 to 2023, $150 in 2026). The differences: *Partly fixed 2026-11-20: `/fr/simpliquer/` now shows the current dinner and links to `/fr/commanditaires/`.*
  - `/fr/simpliquer/` shows the deferred 2020 dinner, where `/get-involved/` shows the current one (§2).
  - `/2025/` (the 26th, 1 November 2025) and `/2026/` (the 27th, 14 November 2026) have no French version. Only the English home page links to `/2026/`, and no page links to `/2025/`.
  - `/fr/home-fr/` has nothing about the 27th dinner; the English home page shows it.
  - The 2024 dinner (the 25th, going by the numbering) has no page in either language.
  - The 2018 dinner post is dated 4 May 2018 in English and 27 November 2018 in French, three days after the dinner. The 2019 dinner recap is dated 9 November 2020 in English and 12 November 2020 in French.
  - The English titles name the year ("2018 FUNDRAISING DINNER", "2019 Fundraising Dinner…"). Both French titles read "ACTIVITÉ DE FINANCEMENT", with no year.
  - The September 2023 notice calls it the "2th" gala in English and the "24è" in French.
  - `/sponsors/` and `/fr/commanditaires/` match line for line: date, time, venue, prices, benefits, sponsors and phone numbers.
- [x] **Med: "8 février 20024"** appears on 7 French pages, including the French home page. *Fixed 2026-11-20.*
- [ ] **Low / decide: "Contact: Dr.S.D.Dwivedi 514 946-1756"** sits in the footer of 24 pages (23 French, plus `/comments/feed/`). It is the foundation's number, as on `/contact/` (kept on 2026-10-25). Whether to name the president there is a board choice.
- [ ] **Low**: Leftover WordPress links in the page header (`/feed/`, `/xmlrpc.php`, `/wp-json/…`, PNG icons, `/superpwa-manifest.json`) return 404 on 13 pages. Visitors don't see them.

---

## 2. French main pages

### /fr/a-propos/

- [x] **High: The board is out of date, from before August 2024.** The English board on `/about-us/` is correct (Alexander, 2026-11-20). The English page has changed three times since then; the French page has received none of these changes: *Fixed 2026-11-20.*
  - Sandeep Sareen as treasurer by 2024-08-06 (commit `e3c5846`);
  - four former members removed on 2024-11-20 (`f2d4860`);
  - Alexander D. Somma added on 2025-07-15 (`c48329d`).
  - It shows **Dominic Talarico** as Trésorier; the current treasurer is **Sandeep Sareen**.
  - It still shows **Hemant M. Shah**, **Marc-Olivier Jussaume**, **Justine Léveillé** (spelled "JUSTIVE" in the first copy) and **Dr. Dushyant Sahai**, all four removed from the English page.
  - It leaves out **Sandeep Sareen** and **Alexander D. Somma**.
  - Fix: copy the seven names and roles from `/about-us/`, then have a fluent reviewer translate the job titles.
- [x] **High**: Placeholder notes are shown to visitors: "TODO Director CRHP Ravi Arole", "TODO Julia Hospital", "TODO Youtube Video (can't find)". *Fixed 2026-11-20.*
- [x] **High**: The page prints twice (new frame, then the old WordPress copy), each copy with its own board and footer, and a stray "c" before the second footer. *Fixed 2026-11-20.* The second copy was hidden on screen, but search engines and screen readers still read it.
- [ ] **Med: Facts that disagree with other pages.**
  - Founding: "En 1987, la fondation … a été créé"; `/about-us/` says "Established in 1988".
  - Computers: "Des ordinateurs ont été mis à la disposition des étudiants"; `/about-us/` says the school is "lacking modern resources such as computers".
  - Graduates: "15 000 étudiants"; `/fr/mission/` says "Plus de 10 000". The two can both be true, but the site should give one figure.
- [ ] **Med: Missing content that English has**: the new Vision (all of India, malnutrition, mental health) and the whole Freedom From Poverty Trust (Lucknow) section. The French Vision still speaks of Jamkhed only.
- [ ] **Med**: "CHRP" should be CRHP (the same mistake is on `/about-us/`). Also "Comprehensive Rurals Health Project", and "depuis plus de 45 ans" (CRHP was founded in 1970). *Partly fixed 2026-11-20: CRHP and the project's name are fixed; "45 ans" is still open.*
- [ ] **Low**: "Azamgargh" (Azamgarh); "Nous nous engageons à que"; "Nous traitées de manière égale"; "une meilleur autonomie"; "impacte"; "elle même le briser"; "s'est doté"; "une fondation situé"; "a été créé"; "nous a tristement quitté"; "Vice Président"; "Conseil Administratif" (should be Conseil d'administration). *Partly fixed 2026-11-20: "Conseil d'administration" is fixed.*

### /fr/home-fr/

- [x] **Med: Search engines are pointed at the wrong page.** The canonical tag and the French alternate (hreflang) say `/sponsorship-tag/surgery/`, and the English alternate says `/get-involved`. *Fixed 2026-11-20.*
- [x] **Med**: The logo links to `/sponsorship-tag/surgery/` (an English leftover shop page), and "English" links to `/get-involved` rather than `/`. *Fixed 2026-11-20.*
- [ ] **Med**: The page says the foundation works in Jamkhed only; the English home page no longer does.
- [ ] **Med: The news is from February 2024.** It includes "8 février 20024", and the "Jour 5" link goes to `/fr`. Nothing about the 2025 or 2026 camps. *Partly fixed 2026-11-20: "20024" and the "Jour 5" link are fixed.*
- [ ] **Med**: Nothing about this year's dinner. The English home page shows "27th Annual Gala — 14 Nov" and links to `/2026/`.
- [ ] **Low**: "Collecte de fond" (fonds); "situé" (située); "Nous suivre sur facebook"; "Select Page" in English; the footer has no address and no Instagram link.

### /fr/mission/

- [ ] **Med: No 2024, 2025 or 2026 camps.** `/mission/` lists five camps in 2024 and two in 2025.
- [ ] **Med**: "Mission à venir" is still "Mission prévue en février 2024", and its text says both "Nous avons terminé" and "qui se déroulera".
- [x] **High**: An editing note is visible to readers: "Les opérations que nous faisons(réalisons ou exécutons )". *Fixed 2026-11-20.*
- [x] **High**: The 2023 section says "prévoit envoyer notre prochaine mission … en février 2022". *Fixed 2026-11-20.*
- [ ] **Low**: "Plus de 10 000 étudiants" here and "15 000" on `/fr/a-propos/`. Pick one figure.
- [ ] **Med**: The number of 2023 camps disagrees. This page says "3 missions humanitaires de chirurgie" were carried out in 2023, `/mission/` shows one camp in February 2023, and `/fr/feed/` says "5 camps chirurgicaux … en 2023". See Questions.
- [ ] **Med**: The February 2020 mission is called "La mission Subhash Khanna" here. `/mission/` calls it "Upper & Lower Surgery Camp" and gives the Subhash Khanna name to the 2024–2025 dental camps.
- [ ] **Med**: The roles in the 2020 team list are in English ("Surgeon", "Nurse", "Pharmacist", "Project manager", "Inhalo therapist", "Dentist").
- [ ] **Low**: 2018 is missing (English has it), and 2014 comes before 2015.
- [ ] **Low**: "ont subit"; "Seize professionnelles … ont été envoyé"; "d'australie constitué"; "chirurgies orthopédique"; "afin de brisé"; "ont du être annulé à cause la"; "Les fonds qui était prévue … ont été utilisé"; "oxygene"; "intraveneux"; "très petite soient munies d'une seul pièce"; "isolation" (isolement); "Coordonateur"; "Résident"; "a été dirigé"; "à construit".

### /fr/simpliquer/

- [x] **High: It advertises a dinner that never took place.** This page is the French twin of `/get-involved/`. It shows "14 novembre 2020" with tickets at "125 $ pour une personne" and "1250$ pour 10 personnes". Both 2020 posts say the board deferred that dinner because of Covid. $125 was the right price from 2018 to 2023, but this is not a historic page: `/get-involved/` gives the current dinner ("Every November") at $150 and $1,500, as does the 2026 data file. *Fixed 2026-11-20.*
- [x] **High**: The email reads "[email protected]", and the link is a 404. Show `info@ffpf.org`. *Fixed 2026-11-20.*
- [x] **Med: No sponsorship section.** `/get-involved/` has the 27th dinner (14 November 2026) and a link to `/sponsors/`. No French page links to `/fr/commanditaires/` at all. *Fixed 2026-11-20.*
- [ ] **Med**: The proceeds are said to fund "nos prochaines missions chirurgicales à Jamkhed"; English says the work now reaches all of India.
- [x] **Med**: A stray "7" before each of the four steps (a leftover icon font). *Fixed 2026-11-20.*
- [ ] **Low**: "est investis"; "matériels médicales"; "Ergotherapeuthe"; "Infirmière" (singular in the list); "tous ont" (lowercase); "Contactez nous"; "traitements variant la vie de quelqu'un" (a mistranslation of "life-changing"); "sur le téléphone"; "pourraient avoir"; "opportunités"; "Collecte de fond"; "Souper bénéfice"; "contacter:"; "Faite un don".

### /fr/nous-joindre/

- [x] **High**: The email reads "[email protected]", and the link is a 404. Show `info@ffpf.org`. *Fixed 2026-11-20.*
- [x] **Med**: The canonical tag is "/?p=700", an old WordPress address, so search engines are pointed at the wrong page. *Fixed 2026-11-20.*
- [ ] **Low**: "Addresse"; "9:00 AM à 5:00 PM" and "11:00 à 4:00 PM" (French usage is 9 h à 17 h).

### /fr/donner/

- [x] **High: A blank page.** It is a copy of CanadaHelps' page header with nothing in the body, titled "la-fondation-de-la-liberation-de-la-pauvrete-inc | CharityProfile | Donate Online", with `lang="en"`. *Fixed 2026-11-20.*
  - It carries CanadaHelps' Google Tag Manager tag (`GTM-NVV45D`) in a `<noscript>` frame, which loads only when JavaScript is off. It is still a third-party tracker nobody approved.
  - `/fr/sponsorship-tag/donate/` is the same page.
- [x] **High**: `/donner` (without `/fr/`) is a 404, and 7 French pages link to it. Five are "Donner" menu buttons (on `/fr/parrainage/` and the four `/fr/sponsorship-*` copies); two are "Faite un don" buttons in the dinner articles. *Fixed 2026-11-20.* `/donner` now redirects to `/donate`.
- [ ] **Med**: The other French "Donner" buttons go through `/donate` to CanadaHelps' **English** page. Confirm and use CanadaHelps' French page for the charity. This is the open card "Update donation page in French".

### /fr/commanditaires/ and /fr/commanditaires/paiement/{or,argent}/

- [ ] **Med**: English menu, English footer, English share details and a "Français" button on a French page.
- **Matches English**: the content agrees with `/sponsors/` line for line. It is this year's record and can stay as it is.
- [ ] **Low**: The French still waits for a fluent reviewer (open in `TODO.md`).

### /fr/parrainage/

- [x] **High**: The wrong CRA number and no legal name (§1). *Fixed 2026-11-20.*
- [ ] **High**: "faire une don" links to `/donner` (404); "PATIENTs parrainés"; one patient's name is cut short in a story heading (the same heading is on `/sponsorship/`). *Partly fixed 2026-11-20: the link now goes to `/donate`.*
- [ ] **Med**: "la plus âgé"; "s'est brûlé aux mains"; "pas fonctionnée" (twice); "ont été capable"; "s'est fait frappé"; "ou il a subit"; "avant bras"; "qu'il a reçus"; "a permit"; "besoins de bases"; "30,000 Rupes".

### /fr/covid-19/

- [x] **High**: Visible text: "Traduit avec `www.DeepL.com/Translator` (version gratuite)". *Fixed 2026-11-20.*
- [ ] **Med**: A 2020 appeal with no date ("un coronavirus récemment découvert"). The sidebar links "Jour 3" to a 404 and "Jour 5" to `/fr`, and its Archives point to English pages.

---

## 3. English main pages

### / (home)

- **No change needed**: the "27th Annual Gala — 14 Nov" banner is this year's dinner. `/fr/home-fr/` has no French equivalent (§2).

### /about-us/

- [ ] **Med**: "Established in 1988" (see the founding-year question).
- [ ] **Med**: The founding is told two ways. Father and son "were the visionary founder", and later "Professor T.D. Dwivedi, the Foundation's founder".
- [ ] **Med**: "CHRP" should be CRHP, and "for over 45 years" is out of date (CRHP was founded in 1970). *Partly fixed 2026-11-20: CRHP is fixed; "45 years" is still open.*
- [ ] **Low**: "Late. Doctor Tryambkeshwar…"; "Mobile clinics have tbureated"; "1988-Till Now"; the tab and share title is "OUR STORY". *Partly fixed 2026-11-20: "tbureated" is fixed.*

### /mission/

- [x] **High**: "After the Covid-19 outbreak in early 2021". The outbreak began in early 2020; `/article/2022/09/` repeats "started in early 2021". *Fixed 2026-11-20.*
- [x] **Med**: French inside the English page: "(Mars 2024)" and "La fondation familiale Vinesh Saxena (Octobre 2024)". *Fixed 2026-11-20.*
- [ ] **Med**: The 2012 entry says the prostheses were made "in 2014".
- [ ] **Med**: There is no 2026 entry. `/teamcanada2026/` counts down to a camp on 1–7 February 2026, but those dates exist only in its script, and `TODO.md` still asks for a confirmed 2026 entry.
- [ ] **Low**: "Februrary" (twice); "February2024"; "proces"; "I t also"; "Sixteen" (capital S); "consisted of"; "construction cement houses"; both "Julia's Hospital" and "Julia Hospital"; the tab title is "CAMPS". *Partly fixed 2026-11-20: "Februrary", "February2024", "proces", "Sixteen" and "consisted of" are fixed.*

### /get-involved/

- [x] **Low**: "become a Gold or Silver sponsor until 12 November" still reads as open. `/sponsors/` already says sign-ups closed on 12 November; match it. *Fixed 2026-11-20.*
- [x] **Med**: Tickets and volunteering still go to the vice-president's personal email, shown in full. Replace it with `info@ffpf.org` (Alexander, 2026-11-20). The board removed these officer contacts from the dinner articles and `/fr/simpliquer/` (Vinod, 2026-10-23), but this page kept them. The 2026 tickets used a Google Form. *Fixed 2026-11-20.*
- [ ] **Low**: "if you would like to part of"; "discuss about"; "make all the difference It Starts With You."; the address is given without the venue's name (Le Châteaubriand). *Partly fixed 2026-11-20: the three wording slips are fixed; the venue name is still missing.*

### /contact/

- [x] **High**: The email reads "[email protected]", and the link returns 404 on the live site (checked 2026-11-20). The page was copied from the old site with Cloudflare's email scrambling baked in, and nothing decodes it any more. Show `info@ffpf.org` as plain text with a mail link. *Fixed 2026-11-20.*
- [x] **Med**: The address behind it is the vice-president's personal Vidéotron address. The public contact is `info@ffpf.org` (Alexander, 2026-11-20). Before the switch, confirm that mail to `info@ffpf.org` reaches a person, with a test sent from an outside address. The ffpf.org mail records point to Cloudflare Email Routing (checked 2026-11-20); whether a rule for info@ exists was not checked. *Fixed 2026-11-20.* Mail to `info@ffpf.org` still needs a test from an outside address.
- [ ] **Decide**: The page lists weekend hours (Saturday and Sunday, 11:00 AM to 4:00 PM). Confirm someone answers then.

### /sponsors/ and /sponsors/pay/{gold,silver}/

- **No content errors**, and `/fr/commanditaires/` matches it line for line. It is this year's record and can stay as it is.

### /2025/ and /2026/

- [ ] **Med**: Neither page has a French version. Only the English home page links to `/2026/`, and no page links to `/2025/`.
- **Historic record, kept**: the 26th dinner on 1 November 2025 and the 27th on 14 November 2026. Their calls to action ("Come 1 Nov…", "Come 14 Nov…") are part of that record.

### /teamcanada2026/

- [ ] **High**: "Fundraising Goal: [INSERT GOAL]".
- [ ] **High**: "$35,000 raised of $100,000 goal" and "35% Raised". Nothing in the repo backs the $35,000, and the $100,000 goal is unconfirmed.
- [ ] **High**: The team is "Dr. Jane Doe … Lead Surgeon" and "John Smith … Anesthesiologist", which `TODO.md` itself calls placeholders. The photos are FFPF's own volunteer photos, so real FFPF people appear under invented names.
- [ ] **High**: A placeholder patient story: "A New Beginning for Aarav … Thanks to the 2024 camp" (`TODO.md` still asks for the real story).
- [ ] **High**: An unconfirmed claim: "100% of your donation goes directly to medical supplies and patient care."
- [ ] **Med**: The page is stale: its countdown targets 1–7 February 2026. Without JavaScript it shows "Camp Begins In 00 Days"; with it, the "See the Impact Report" button points to `#impact`, which does not exist, and `#updates` doesn't exist either. `TODO.md` already recommends redirecting the page to `/mission/` once a 2026 entry is confirmed.

---

## 4. News articles

### 34 articles with no text

Each page shows only a line such as `Comments on: … https://wordpress.org/?v=6.4.3`. Its stored title is that same feed title, which displays as "[object Object]". The site was imported from each post's comment feed instead of the post itself.

The real text survives in `src/src/<date>/<slug>/`, which is not built. Six posts sit under a different name there:

- `2024/02/04/feb-4th-day-one-of-the-mission`;
- `2024/02/08/feb-7-2024` (the 7 February post);
- `2024/02/09/feb-8-2024` (the 8 February post);
- `2023/05/15/upcoming-february-2024-mission`;
- `2023/06/23/merci-mr-suvagya-vasishta-arva-pour-votre-soutien`;
- `fr/2022/09/27/mission-prevue-en-fevrier-2023`.

When restoring the text, be careful with personal details:

- The 2022 and 2023 dinner posts hold the president's personal email and a former treasurer's phone number and email. Remove them, in line with the board's 2026-10-23 decision on the 2018–2019 dinner pages, and give `info@ffpf.org` in their place. Dr. D's FFPF number, 514 946-1756, stays. The rest of each dinner post (date, venue, $125 price) is historic and stays, and the English and French copies already agree on those facts.
- Confirm consent for the 2024 patient stories, which are not on the site yet.

- [ ] /article/2019/09/29/up-comming-mission-february-2020/
- [ ] /article/2020/11/09/22nd-annual-freedom-from-poverty-foundation/
- [ ] /article/2020/11/12/23nd-annual-freedom-from-poverty-foundation-fundraising-dinner/
- [ ] /article/2020/11/17/subhash-khanna-mission-2020/
- [ ] /article/2022/09/27/mission-scheduled-for-february-2023/
- [ ] /article/2022/09/28/23rd-annual-freedom-from-poverty-foundation-dinner-saturday-november-5-2022/
- [ ] /article/2023/05/15/24th-annual-freedom-from-poverty-foundation-dinner-saturday-november-11-2023/
- [ ] /article/2023/05/15/february-2024-mission/
- [ ] /article/2023/06/23/MERCI MR. SUVAGYA VASISHTA ARVA POUR VOTRE SOUTIEN/ (the address contains spaces, and a French title sits in the English archive)
- [ ] /article/2023/06/23/since-2009/
- [ ] /article/2023/09/29/24th-annual-freedom-from-poverty-foundation-dinner-saturday-november-11-2023-2/
- [ ] /article/2024/02/04/feb-4-2024/
- [ ] /article/2024/02/05/feb-5-2024/
- [ ] /article/2024/02/06/feb-6-2024/
- [ ] /article/2024/02/07/feb-7-2024/
- [ ] /article/2024/02/08/janila-2024-02-09-09_52_28-2/ (the address is an image file name; renaming it `feb-8-2024` fixes 26 broken links)
- [ ] /article/2024/02/09/feb-9-2024/
- [ ] /fr/article/2018/11/27/mission-a-venir-decembre-2018/
- [ ] /fr/article/2019/09/29/mission-a-venir-fevrier-2020/
- [ ] /fr/article/2020/11/12/22e-edition-annuelle-de-la-freedom-from-poverty-foundation-diner-de-collecte-de-fonds/
- [ ] /fr/article/2020/11/12/23e-diner-annuel-de-collecte-de-fonds-de-la-freedom-from-poverty-foundation/
- [ ] /fr/article/2020/11/17/la-mission-subhash-khanna-2020/
- [ ] /fr/article/2022/09/27/mission-fevrier-2023/
- [ ] /fr/article/2022/09/28/23-e-edition-du-souper-benefice-annuel-de-la-fondation-pour-la-liberation-de-la-pauvrete-samedi-le-5-novembre-2022/
- [ ] /fr/article/2023/05/15/le-24e-diner-annuel-souper-annuel-de-la-fondation-freedom-from-poverty-samedi-11-novembre-2023/
- [ ] /fr/article/2023/05/15/mission-prevue-en-fevrier-2024/
- [ ] /fr/article/2023/06/23/15591/ (the address is a WordPress post number)
- [ ] /fr/article/2023/09/29/24e-diner/
- [ ] /fr/article/2024/02/04/mission-ffpf-2024-jour-1/
- [ ] /fr/article/2024/02/05/mission-ffpf-2024-jour-2/
- [ ] /fr/article/2024/02/06/mission-ffpf-2024-jour-3/
- [ ] /fr/article/2024/02/08/mission-ffpf-2024-jour-4/
- [ ] /fr/article/2024/02/09/ffpf-mission-jour-5-2024/
- [ ] /fr/article/2024/02/09/ffpf-mission-jour-6-2024/

### Articles that do have text, and the monthly archives

Many archive entries show raw markdown such as `[ 23nd Annual … ](` instead of a working link. Where an entry points somewhere, the target is noted.

- [ ] **/article/2018/05/04/fundraising-dinner/**: **Med**: Dated 4 May 2018, while its French twin is dated 27 November 2018. The facts agree (24 November, 7985 Maurice-Duplessis, $125). **Low**: The text gives no year ("November 24 –").
- [ ] **/article/2018/05/**: **Med**: The entry links to `/fr`.
- [ ] **/article/2018/11/05/up-coming-mission-december-2018/**: **Med**: After "Here are the members who will participate in the December 2018 mission", the list of members is missing.
- [ ] **/fr/article/2018/11/27/activite-de-financement/** and **/fr/article/2019/09/28/activite-de-financement-2/**: *Partly fixed 2026-11-20: both "Faite un don" links now go to `/donate`.*
  - **Med**: "Faite un don" links to `/donner` (404).
  - **Med**: Both posts have the same title, "ACTIVITÉ DE FINANCEMENT", with no year; the English titles give it. The 2018 post is dated 27 November for a dinner on 24 November; English dates it 4 May.
  - **Low**: "les billets contacter:"; "rendre l'utile à l'agréable" (should be joindre); "Fondation LIBÉRATION DE LA PAUVRETÉ".
- [ ] **/article/2019/09/**: **Med**: "February 2020 Mission February 2020", and both entries have empty links. **Med**: A post dated September 2019 says the mission "took place".
- [ ] **/fr/article/2019/09/**: **High**: The title says "MISSION À VENIR Février 2020", and the text says it "s'est déroulée". **Med**: The entries link to `/fr`.
- [ ] **/article/2020/11/**: **Med**: All three entries show raw markdown, and the targets are swapped: "23nd Annual…" points to the 2022 post, and "22nd Annual…" points to the "23nd" post. **Low**: "23nd" in the title and the address; "held its' 22nd"; "22nd FFPS dinner"; the 22nd-dinner recap is dated 9 November here and 12 November in French. *Partly fixed 2026-11-20: the links and their targets are fixed; the Low items remain.*
- [ ] **/fr/article/2020/11/**: **Med**: The entries point to `/fr` (two of the three show raw markdown). **Low**: "sa 22e collecte de fonds annuelle dîner".
- [x] **/article/2022/09/**: **High**: "Covid-19 disease, which started in early 2021". *Fixed 2026-11-20.*
- [ ] **/fr/article/2022/09/**: **High**: "prochaine mission … en février 2022" under a February 2023 title. **Med**: The dinner entry shows raw markdown pointing to the 2020 postponement post. **Low**: "A Samedi le 5 novembre, 2022 le 23 e édition". *Partly fixed 2026-11-20: the year is fixed; the dinner entry still points to the 2020 post.*
- [ ] **/article/2023/05/**: **High**: Dated 15 May 2023, it says the 2024 mission is finished ("complete this past Februar."). **Med**: The first entry links to `/fr`; the second shows raw markdown.
- [ ] **/fr/article/2023/05/**: **High**: It says both "Nous avons terminé" and "qui se déroulera". **Low**: The title reads "Le 24e dîner annuel souper annuel de la Fondation…".
- [ ] **/article/2023/06/**: **High**: "English video coming soon." **Med**: The "Since 2009" entry links to `/fr`; the second entry shows raw markdown. *Partly fixed 2026-11-20: the note is gone.*
- [ ] **/fr/article/2023/06/**: **High**: "An english message will follow." on a French page. **Med**: The entry shows raw markdown pointing to the English address with spaces. *Partly fixed 2026-11-20: the note is gone.*
- [ ] **/article/2023/09/** and **/fr/article/2023/09/**:
  - **Med**: "since 1993" / "depuis 1993" (see the founding-year question).
  - **Med**: "FONDATION LIBERTÉ DE LA PAUVRETÉ" (French).
  - **Med**: Both entries show raw markdown pointing to the May post.
  - **Low**: "its 2th annual gala dinner" (English); French says "24è".
- [ ] **/article/2024/02/**: **Low**: "The Canadien team".
- [ ] **/article/2024/02/page/2/**: **Med**: "Day 1" shows raw markdown pointing to `/article/2024/02/04/`, a 404, and "Next Entries »" goes to `/`. **Low**: "Misson". *Partly fixed 2026-11-20: both links are fixed; "Misson" remains.*
- [ ] **/fr/article/2024/02/** and its **page/2/**: **Med**: "FFPF Mission Jour 5 2024" links to `/fr`. **Low**: "4ième"; "Nouveau jour est"; "« Older Entries" in English. *Partly fixed 2026-11-20: the "Jour 5" link is fixed.*
- [ ] **/article/2020/covid-19-en/**: **Med**: Undated 2020 health advice ("too heavy to hang in the air").
- [ ] **Decide**: The 2023 camp's namesake is spelled two ways (on `/mission/` and on `/article/2023/06/`). Confirm the spelling with the family.

---

## 5. Pages that should not be public

Each of these pages can be found by search engines today. The recommendation is to remove each one and redirect its address to the right live page.

The exception is the patient-appeal pages (`/sponsorship/…`, `/shop/`, `/sponsorship-tag/…`, `/sponsorship-category/…`, `/fr/parrainage/` and the `/fr/sponsorship-*` copies). They were restored on purpose on 2026-10-21, once consent was confirmed for every patient shown (`TODO.md`, `AGENTS.md`). For those, fix how they look and what they say; whether they stay up is the board's call.

- [x] **High** `/our_test_page/`: a markup test page titled "Canadians.Love/our_test_page", with a broken image. *Fixed 2026-11-20.*
- [x] **High** `/posts/blog/en/2025-01-06-day-one-of-cap-2025/`, `/posts/blog/en/2025-01-07-ffpf-day-2/`, `/posts/blog/en/2025-01-07-ffpf-camp-2025-day-3/`: CMS test posts ("got amazing things done :D", "This is in markdown.", "Some text"). *Fixed 2026-11-20.*
- [x] **High**: Empty pages (0 bytes): `/posts/blog/{fr,de,pt}/` (three posts each) and `/pages/{de,pt}/breaking-the-poverty-cycle-…/`. *Fixed 2026-11-20.*
- [ ] **High** `/pages/fr/breaking-the-poverty-cycle-…/`: a bare HTML fragment with no menu or footer. `/pages/en/…` is an unlinked copy of the home page's introduction. *Partly fixed 2026-11-20: `/pages/fr/` is gone and redirects to the French home; `/pages/en/` stays.*
- [ ] **High** `/success-stories/` and `/upcoming-camps/`: a heading and nothing else.
- [x] **High** `/comments/feed/` and `/fr/comments/feed/`: copies of the old home pages ("Home - FFPF", "Accueil - FFPF"). *Fixed 2026-11-20.*
- [ ] **High** `/fr/sponsorship-tag/{burn,heal,surgery}/` and `/fr/sponsorship-category/surgery/`: four more copies of the old French home page, with the wrong CRA number.
- [ ] **High** `/fr/feed/`, `/shop/feed/`, `/sponsorship-tag/{burn,donate,heal,surgery}/feed/`, `/sponsorship-category/surgery/feed/`: raw RSS shown as a page: feed channel text (`Shop - FFPF https://www.ffpf.org/shop/ … wordpress.org/?v=6.4.3`) with "]]>" markers mid-text. The English feeds sit inside the site frame; `/fr/feed/` has no menu or footer at all. `/fr/feed/` also says "existe depuis 1993", "5 camps chirurgicaux … en 2023" and "plus de 1000 patients". *Partly fixed 2026-11-20: `/fr/feed/` is gone; the shop and tag feeds wait for the patient-appeal decision.*
- [ ] **High** `/shop/`, `/sponsorship-tag/{burn,donate,heal,surgery}/`, `/sponsorship-category/surgery/`: leftover shop listings, with "$ 1.00" prices and "Sort by price: low to high". `/sponsorship-tag/burn/` says "Showing all 20 results" above 5 products. `/sponsorship-tag/heal/` shows raw markdown.
- [ ] **High** the five `/sponsorship/<first name>/` pages: patient appeals from October 2019, shown as "$ 1.00" products with "Add to cart" (the cart does nothing).
  - Raw markdown shows (`[ donate ](/sponsorship-tag/donate/)`).
  - One page's title names a different patient from the one in its address.
  - French sits inside the English text, and the ages are six years out of date.
  - **Decide**: Keep the shop format, rewrite them as plain appeals, or retire the 2019 appeals. Consent is on file.
- [ ] **Med** `/sponsorship/`: a second WordPress menu ("Select Page"), the cut-short name in a heading, and an unbacked "a thousand families".

---

## Questions for the board

Each needs an officer's answer before the pages can be fixed. Heaviest first. Three earlier questions are settled (see "Decided on 2026-11-20" at the top): the board, the public email and the dinner pages.

1. **Founding year.** The pages say 1987, 1988 and 1993; `/fr/feed/` says "créée à Montréal en 1993". Is 1987 or 1988 the start in India and 1993 the Canadian incorporation? Which year should each page give?
2. **School figures.** One graduate figure: "more than 10,000" or 15,000? Does the school have computers?
3. **2023 camps.** One, three or five? Can the site state "more than 1,000 patients"?
4. **Name of the February 2020 mission.** "Upper & Lower Surgery Camp" or "Subhash Khanna"?
5. **`/teamcanada2026/`.** Replace the placeholders with real figures and people, or take the page down?
6. **Patient appeals** (`/sponsorship/…`, `/fr/parrainage/`). Consent is on file (2026-10-21). Should they keep the $1.00 shop format, become plain appeals, or stay as a dated 2019 record?
7. **The 2024 dinner.** Was there a 25th dinner in 2024? If so, should it get a page in both languages, as 2025 and 2026 have in English?
8. **Weekend office hours** on `/contact/`: are they real?
9. **The president's name in French footers.** Keep "Contact: Dr.S.D.Dwivedi", or just give the number?
