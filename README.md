# Kredens Destine LLC — Website

Static site for **Kredens Destine LLC**, a service-disabled veteran-owned
multidisciplinary government contracting and professional services company
established 27 May 2021 and headquartered in Waldorf, Maryland.

No build step, no dependencies, no server-side code. Open `index.html` in a
browser, or deploy the folder to any static host.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — a guided five-step walkthrough, see *Homepage structure* below |
| `about.html` | About Us — company overview, mission, vision, core values, quality systems, target clients |
| `leadership.html` | Executive Leadership — Andrew Robinson and Mekdes Robinson, CPA |
| `services.html` | Services & Business Divisions — overview, grouped by status, linking to all eight |
| `division-janitorial.html` | Janitorial & Custodial Services — **Active** |
| `division-facilities.html` | Facilities Management & Support — **Active** |
| `division-transportation.html` | Transportation Services — **Expansion** |
| `division-construction.html` | Construction & Renovation — **Expansion** |
| `division-accounting.html` | Accounting & Financial Services — **Expansion** |
| `division-behavioral.html` | Behavioral Health, Therapy & Psychology — **Planned** |
| `division-food.html` | Food Services & Catering — **Planned** |
| `division-residential.html` | Residential Care & Assisted Living — **Planned** |
| `capabilities.html` | Government Contracting Capabilities — company data, NAICS by division, engagement routes |
| `certifications.html` | Certifications & Registrations — federal, Virginia and Maryland, plus procurement systems |
| `experience.html` | Corporate Experience — **anonymized**, see *Client confidentiality* below |
| `careers.html` | Careers & Employment — opportunity areas and how to apply |
| `partnerships.html` | Business Partnerships — primes, subcontractors, suppliers, professional partners |
| `contact.html` | Contact Us — full contact details and enquiry form |
| `book.html` | Request a Quote — division-aware service request form |
| `capability-statement.html` | Printable one-page capability statement (Print / Save as PDF) |
| `css/styles.css` | All styling |
| `js/main.js` | Dropdown nav, current-page highlighting, scroll reveals, both form handoffs |
| `assets/favicon.svg` | Browser tab icon |

## Client confidentiality — read before editing

**No specific government agency name, facility name, contract number or award
value appears anywhere on this site.** This is deliberate, per instruction from
the owner, pending confirmation that publication is permitted under each
contract.

`experience.html` conveys the contract record through *facility types* and
*demonstrated capability* instead — public-facing service centers, regional
offices, maintenance and fleet facilities, libraries and community centers,
behavioral health facilities, and so on — with a visible notice that specific
references are released directly to evaluators on request.

The detailed contract portfolio is **not stored in this repository** and must
not be added to it, including in HTML comments: comments ship to the browser
and are visible via View Source. Keep that list outside the repo until the
owner confirms publication is permitted, then add entries to `experience.html`
with explicit approval per contract.

## Before you publish — required edits

Placeholders are marked in the HTML with a dashed gold `Add …` chip (CSS class
`.tbd`). Search the project for `class="tbd"` to find every one.

1. **UEI and CAGE code** — `capabilities.html` (Company Data) and
   `capability-statement.html` (Company Data).
2. **NAICS reconciliation** — the NAICS table in `capabilities.html` maps to
   the stated divisions but must be checked against the authoritative code
   selections on the company's SAM.gov registration.

Everything else — company name, establishment date, headquarters, phone, email,
website, certifications, certification number and dates, and both executive
profiles — is filled in with real data.

Once real values are in place, delete the surrounding `<span class="tbd">`
wrapper so the text renders as normal content.

## Homepage structure

The homepage is deliberately sequenced rather than dense. A visitor should be
able to self-identify and leave for the right page within one screen.

1. **Front door** — one headline, one sentence, two buttons, and a quiet
   credential line. No card grid above the fold.
2. **Step 1 — Start here.** Four paths: contracting officer, commercial or
   residential client, teaming partner, jobseeker. This is the most important
   block on the site; it answers "what am I here for?" before anything else.
3. **Step 2 — Who we are.** Eight plain facts in a uniform grid.
4. **Step 3 — What we do.** The eight divisions as a calm uniform list with
   status labels, not eight competing cards.
5. **Step 4 — Why it holds up.** Four standards.
6. **Step 5 — Next step.** Three routes to making contact.

Keep the step numbering only while the page remains a sequence. If the
homepage stops being a walkthrough, drop the numbers rather than leaving them
as decoration.

## Capability and strategic direction

`capabilities.html#capability-direction` carries the site's central argument,
framed from a contractor's position rather than an agency's:

- **Tier 1 — Operational.** Performing under contract today. A buyer can award
  now and request references.
- **Tier 2 — Expansion.** Capability and personnel in place, capacity scaling.
  A buyer can solicit, and we state what capacity we can commit.
- **Tier 3 — Strategic.** Licensure and personnel being established. A buyer
  can include us in market research, and we give an honest readiness date.

Each tier names its divisions and says what the buyer can do with it. The same
framing appears in compressed form on the homepage (Step 3) and the services
overview, and every division page carries its own status plus, where relevant,
a development roadmap.

Keep the three tiers and the division labels in agreement. If a division moves
tier, update it in five places: its own page, `services.html`, the homepage
division list, the tier lists on `capabilities.html`, and the NAICS status
column.

## Orientation

Every page except the homepage opens with a breadcrumb (`.crumbs`), so a
visitor arriving from search knows where they are. Division pages read
Home › Services & Divisions › *division*.

Pages with three or more content sections also carry an **"On this page"**
contents nav, the orientation device public-sector sites lean on. It is
generated by `postprocess.py` from the page's own `<h2>` headings, which also
assigns a stable `id` to any section lacking one. The homepage, capability
statement and quote form are excluded: the first is already a numbered
walkthrough, the second is a print document, the third is a single form.

A note on the visual register: the site is styled for the restraint and
clarity of public-sector sites, but it deliberately does **not** imitate an
official government site — no `.gov`-style banner, seals or agency branding.
Kredens Destine is a contractor, not an agency, and implying otherwise would
be a problem rather than a feature.

## Division pages — how to expand them

Every division has its own page so its content can grow independently as
contracts, licenses and personnel are obtained. Each page follows the same
structure:

1. **Hero** — status, availability, primary NAICS, service area
2. **Overview** and **Who This Division Serves**
3. **Services Offered** — the full listing; add entries as capability grows
4. **Standards & Delivery** — how the division is run
5. **Development Roadmap** — present on Expansion and Planned divisions only;
   publishes the sequence of what is being built next
6. **Division Record** — the three panels that fill over time, below
7. **NAICS for This Division**
8. **Previous / next division** pager

### The three Division Record panels

Each division page carries `#division-record` with three panels, and each has
an HTML comment showing exactly what to add:

- **Licenses & Credentials** — add licenses and certifications as obtained
  (e.g. a contractor licence number, a food safety permit, clinical licensure)
- **Key Personnel** — add professional personnel as they join, with role and
  credential
- **Contract Performance** — add contracts **only** once the client confirms
  publication is permitted under that contract. The comment in the markup
  repeats this restriction.

### Adding a ninth division

1. Add the page as `division-<key>.html`, following an existing one.
2. Add it to the Services dropdown and the footer in every page's chrome.
3. Add a card to `services.html` under the right status group and to the
   homepage division grid.
4. Add a radio option to the quote form in `book.html` with
   `data-key="<key>"`.

`js/main.js` lights the Services nav item for any file beginning `division-`,
so no JavaScript change is needed.

## Division status labels

Every division is labelled with where it genuinely stands — on the homepage,
the services overview, its own division page, the NAICS table and the
capability statement:

- **Active Division** — operating today under current contracts
  (Janitorial & Custodial; Facilities Management & Support)
- **Expansion Division** — capability in place and actively being scaled
  (Transportation; Construction & Renovation; Accounting & Financial)
- **Planned Division** — in development, pending licensure and personnel
  (Behavioral Health & Psychology; Food Services & Catering; Residential Care)

Keep these honest. They are the reason a contracting officer can trust the rest
of the site, and several pages state explicitly that we do not bid work we are
not positioned to perform.

## Notices that must stay

The behavioral health material carries three things that are not decoration:

1. A **crisis notice** (988 / 911) on `services.html#behavioral`, and shown on
   `book.html` whenever the behavioral health path is selected.
2. A **do-not-send-clinical-details notice**, because the form hands off to
   plain email and is not a secure channel for health information.
3. A statement that **clinical services are delivered through appropriately
   licensed and credentialed professionals**.

Transportation carries a matching "not an ambulance" notice, and construction
carries a note that licensed-trade scopes are performed by licensed
subcontractors under our oversight. Do not remove these when editing copy.

## Navigation

Top level is Home / Services / Government / Company / Contact, plus a "Request
a Quote" button. Services, Government and Company are dropdowns; `js/main.js`
lights the parent section while you are on any page inside it.

Hover-to-open is handled in CSS and gated on `(hover: hover) and (pointer:
fine)`. Doing it in JavaScript as well made a tap on a touch device fire
`mouseenter` *and* `click`, which opened the menu and immediately closed it.

## Deep links into the quote form

Each division links to `book.html?service=<key>` and the form preselects that
division on load. Keys: `janitorial`, `facilities`, `transportation`,
`construction`, `accounting`, `behavioral`, `food`, `residential`, `other`.
They are set via `data-key` on each radio — keep them in sync if you add a
division.

## Capability statement PDF

`capability-statement.html` is styled for both screen and print. The
**Print / Save as PDF** button opens the browser print dialog; "Save as PDF"
produces a clean one-page letter-size document with the site chrome removed.
Re-check the page count after adding content, and regenerate after updating
UEI, CAGE or contact details.

## Forms

Neither form posts anywhere — both compose a `mailto:` with the fields filled
in, so the site needs no backend. A visitor on a device with no mail client
configured will stall. If you want submissions to land directly in an inbox or
CRM, that needs a form service (Formspree, Netlify Forms) or a small backend;
the markup is ready for either.

## Deploying

### Live domain

The site is prepared for **GitHub Pages** on `www.kredens-destine.org`:

- `CNAME` holds the custom domain. GitHub Pages reads this file; if you also
  set a custom domain in **Settings → Pages**, it must match exactly or the
  two will fight.
- `.nojekyll` stops Jekyll from processing the folder.
- `robots.txt` allows everything and points at the sitemap.
- `sitemap.xml` lists all pages. **Regenerate it when pages are added or
  removed** — it is a static file and will otherwise go stale.

Remaining steps, which have to happen in GitHub and at your DNS provider:

1. Merge the working branch into `main`.
2. **Settings → Pages → Source:** Deploy from a branch → `main` → `/ (root)`.
3. At your DNS provider add a CNAME for `www` pointing to
   `dame-hub.github.io`, plus four A records on `@` for the bare domain
   (confirm the current IPs against GitHub's custom-domain documentation).
4. Tick **Enforce HTTPS** once the certificate has issued.

**Do not touch the MX records.** Website records and mail records are
different types; adding A and CNAME entries will not affect Google Workspace
email. Changing nameservers will, unless MX, SPF, DKIM, DMARC and the Google
verification TXT are recreated at the new provider first.

### Other hosts

Any static host works — GitHub Pages, Netlify, Cloudflare Pages, S3, or
standard web hosting, pointed at `www.kredens-destine.org`. For GitHub Pages,
enable Pages on the branch and root folder; the included `.nojekyll` file
prevents Jekyll from interfering with asset paths.

## Browser support

Modern evergreen browsers. The layout degrades gracefully: content is visible
without JavaScript (the reveal animation is scoped to a `js` class that a head
script removes again if `main.js` fails to load), and `prefers-reduced-motion`
is respected.
