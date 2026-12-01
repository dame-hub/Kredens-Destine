# Kredens Destine LLC — Website

Static site for **Kredens Destine LLC**, a service-disabled veteran-owned
multidisciplinary government contracting and professional services company
established 27 May 2021 and headquartered in Waldorf, Maryland.

No build step, no dependencies, no server-side code. Open `index.html` in a
browser, or deploy the folder to any static host.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — positioning, eight divisions with status, certifications, target clients |
| `about.html` | About Us — company overview, mission, vision, core values, quality systems, target clients |
| `leadership.html` | Executive Leadership — Andrew Robinson and Mekdes Robinson, CPA |
| `services.html` | Services & Business Divisions — all eight divisions in full detail |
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

## Division status labels

Every division is labelled with where it genuinely stands, on the homepage, the
services page, the NAICS table and the capability statement:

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

Any static host works — GitHub Pages, Netlify, Cloudflare Pages, S3, or
standard web hosting, pointed at `www.kredens-destine.org`. For GitHub Pages,
enable Pages on the branch and root folder; the included `.nojekyll` file
prevents Jekyll from interfering with asset paths.

## Browser support

Modern evergreen browsers. The layout degrades gracefully: content is visible
without JavaScript (the reveal animation is scoped to a `js` class that a head
script removes again if `main.js` fails to load), and `prefers-reduced-motion`
is respected.
