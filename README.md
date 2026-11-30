# Kredens Destine — Website

Static site for **Kredens Destine LLC**, a service-disabled veteran-owned
(SDVOSB) company in Waldorf, Maryland.

The site serves **two audiences**. Private clients — businesses, property
managers and households — arrive at Services and Request a Quote. Government
buyers arrive at Government, which hubs the contracting pages. The homepage
splits the two paths explicitly so neither audience has to wade through the
other's material.

No build step, no dependencies, no server-side code. Open `index.html` in a browser,
or deploy the folder to any static host.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — audience split (hire us / award us), five service categories, credibility, how it works |
| `services.html` | **Private-client catalogue.** Five categories, every service, with per-category quote links |
| `book.html` | **Quote request form.** Service, location, frequency, contact, details |
| `government.html` | Government hub — links the four contracting pages, certifications, ways to engage |
| `about.html` | Company story, mission and vision, leadership, quality/risk/workforce systems, core values |
| `capabilities.html` | Full scope detail for each of the five divisions, with honest capability status labels |
| `past-performance.html` | Awarded and performed contracts only (VA DMV Rocky Mount, VA DMV Jonesville, VA DWR Verona) |
| `contracting.html` | Company data, certifications, NAICS codes and service categories, ways to engage |
| `capability-statement.html` | Printable one-page capability statement (Print / Save as PDF button) |
| `contact.html` | Contact details and enquiry form, routed for both audiences |
| `css/styles.css` | All styling |
| `js/main.js` | Mobile nav, active-link highlighting, scroll reveals, both form handoffs |
| `assets/favicon.svg` | Browser tab icon |

## Before you publish — required edits

Placeholders that must be replaced are marked in the HTML with a dashed gold
`Add ...` chip (CSS class `.tbd`) so they cannot ship unnoticed. Search the
project for `class="tbd"` to find every one.

1. **UEI and CAGE code** — `contracting.html` (Company Data table) and
   `capability-statement.html` (Company Information table). These are the only
   two hard blockers; everything else on the site is filled in.
2. **Procurement point of contact** — name, title, direct phone, and email in
   `contact.html`, `contracting.html`, and `capability-statement.html`.
3. **Email address** — the site uses `info@kredensdestine.com` as a stand-in.
   Replace it everywhere, including:
   - `data-recipient` on the form in `contact.html`
   - `data-recipient` on the quote form in `book.html`
   - the visible `mailto:` links in `contact.html`
4. **Booking phone number** — the "Prefer to Talk?" panel in `book.html`.
5. **Website URL** — in the capability statement contact block.

Once real values are in place, delete the surrounding `<span class="tbd">` wrapper
so the text renders as normal content.

## Capability status labels

The site deliberately distinguishes what is proven from what is being built:

- **Core Service Line** — active contract performance with references (janitorial & facility support)
- **Growing Capability** — operational today, being expanded (behavioral health & human services;
  transportation; professional & accounting)
- **Division in Development** — licensing and capacity still being completed (construction & facility maintenance)

Laboratory cleaning is listed under janitorial as *in development* and should only be
moved into performed scope once it has actually been performed.

## Adding new past performance

`past-performance.html` contains a commented-out `<article class="pp-card">` template.
Copy it, fill it in, and remove the comment markers — **only after a contract is
officially awarded**. Pending awards (Lorton, Calvert, and any others under
evaluation) intentionally do not appear anywhere on the site.

The same rule applies to the past performance preview cards on `index.html`
and the Past Performance block in `capability-statement.html`.

## Capability statement PDF

`capability-statement.html` is styled for both screen and print. The
**Print / Save as PDF** button opens the browser print dialog; choosing
"Save as PDF" produces a clean one-page letter-size document with the site
chrome removed. Regenerate it after updating UEI, CAGE, or contact details.

## Deploying

Any static host works — GitHub Pages, Netlify, Cloudflare Pages, S3, or standard
web hosting. For GitHub Pages, enable Pages on the branch and root folder; the
included `.nojekyll` file prevents Jekyll from interfering with asset paths.

## Browser support

Modern evergreen browsers. The layout degrades gracefully: scroll reveal
animations fall back to always-visible content without `IntersectionObserver`,
and `prefers-reduced-motion` is respected.

## Source of truth for the capability statement

`capability-statement.html` is derived from the company's Word capability
statement, updated to reflect current status: certifications active (SDVOSB,
Virginia SWaM, Maryland VSBE and CSB), SAM.gov/eVA/eMMA registered, and the
three awarded Virginia contracts listed under past performance.

If the Word document is revised, update this page to match so the two never
disagree — a contracting officer comparing them will notice.

## Two audiences, one site

**Navigation** is Home / Services / Government / About / Contact, plus a
"Request a Quote" button. The four contracting pages (`capabilities`,
`past-performance`, `contracting`, `capability-statement`) have no nav item of
their own — they hang off `government.html` and the footer. `js/main.js` keeps
the Government nav item lit while you are on any of them.

**Deep links into the quote form.** Each service category links to
`book.html?service=<key>`, and the form preselects that category on load. Keys:
`cleaning`, `construction`, `counseling`, `transportation`, `accounting`,
`other`. They are set via `data-key` on each radio — keep them in sync if you
add a category.

## Counseling: notices that must stay

The counseling material carries three things that are not decoration:

1. A **crisis notice** (988 / 911) on `services.html#counseling` and shown on
   `book.html` whenever the counseling path is selected.
2. A **do-not-send-clinical-details notice**, because this form hands off to
   plain email and is not a secure channel for health information.
3. A statement that **clinical care is delivered by licensed clinicians**.

The transportation section carries a matching "not an ambulance" notice. Do not
remove these when editing copy.

## Forms

Neither form posts anywhere — both compose a `mailto:` with the fields filled
in, so the site needs no backend. If you later want submissions to land in an
inbox or CRM without opening the visitor's mail app, that requires a form
service (Formspree, Netlify Forms) or a small backend; the markup is ready for
either.
