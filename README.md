# ATN Portfolio | علي طارق نصر

Professional portfolio for Ali Tarek Nasr — ELV & Integrated Technology Solutions Engineer. Systems design, technical pre-sales, smart automation and independent digital products. The portfolio headline describes his professional specialization; career history preserves the actual job titles.

**Ali Tarek Nasr (علي طارق نصر)** — متخصص في تصميم حلول التيار الخفيف وتقنية المعلومات والاتصالات وهندسة ما قبل البيع والأتمتة الذكية والبرمجيات.

- [Official portfolio / الموقع الرسمي](https://alitarek-x.github.io/ATN-Portfolio/)
- [Arabic portfolio / النسخة العربية](https://alitarek-x.github.io/ATN-Portfolio/ar/) (Arabic portfolio)
- [LinkedIn](https://www.linkedin.com/in/alitareknasr/)

## Run locally

No build step or application dependencies. From the repository root:

```sh
python -m http.server 8000
```

Open http://localhost:8000. GitHub Pages serves the same files from the repository root.

## Where to make changes

| File | Responsibility |
| --- | --- |
| `index.html` | Page structure, portfolio copy, links and accessible controls |
| `portfolio-data.js` | Project records and vendor groups |
| `i18n.js` | English/Arabic dictionary and language switching |
| `app.js` | Navigation, project filtering, vendor selection, engineering canvas and Quran audio |
| `motion.js` | Ambient animation |
| `smart-home.js` | Interactive room controls, scenes and simulated automation |
| `qarar.js` | Qarar interface concept |
| `credentials.js` | Certificate image viewer |
| `base.css`, `identity.css`, `engineering.css`, `portfolio.css`, `profile.css`, `litardha.css` | Stylesheet layers, loaded in this order |

When adding a project, add its region, sector, title and description to the data file; add corresponding Arabic translations to the dictionary. Use English text as dictionary keys. All public images and fonts are local; the Quran recitation is an external stream.

The smart-home and Qarar interactions are portfolio demonstrations, not live equipment or live business data. Do not add credentials, internal client records or private source material to this public repository.

## Checks

Run `python tools/check_site.py` using Python 3 and Node.js to check local asset references, unique IDs, script syntax and project records. Before merging, also verify navigation, language persistence, filters, calculator, smart-home controls, Qarar tabs, certificate dialogs and audio on desktop and mobile.

Font licenses are included beside their respective font files.

### Professional profile

`profile.css` styles the profile portrait, career timeline, engineering perspective, case studies and technical notes; `index.html` contains their public-facing copy. All new sections are available in English and Arabic and use the existing hash navigation. The portrait is an approved styled image; the web version is compressed without changing its composition.

Career periods and roles are presented without employer names. Case studies describe individual contributions and technical disciplines rather than administrative project status. Describe concept designs and engineering work accurately without implying execution or completion. Do not publish client identities, internal project files, exact quantities, pricing, procurement documents, supplier contacts or identifiable system layouts. Vendor partnership registrations are undertaken on behalf of the employer, and the brand list indicates technology experience rather than a claim of personal partnerships. The open/close career and case details use native HTML controls; no additional library is required.

### LITARDHA | لِتَرْضَىٰ

The digital studio displays the three supplied visual identity artworks (emerald, ivory and moonlight) in equal-sized frames, with their original proportions preserved. Their full-size views are linked directly; the single recitation player and bilingual navigation are retained. Legacy product hash links redirect internally to the new identity. Run `node tools/check_litardha.cjs` to verify the artwork, bilingual identity and shared audio behavior.
 
## V18 Release — Cyber Luxury

- GitHub Pages serves the official portfolio from the repository root. Preserve the permanent public URL and all published deep links.
- Interactive circuit background with full/reduced effects; light and dark appearance; English and Arabic.
- Project gallery: stable 3D card rotation, direct project details and shareable links. Update `release18-data.js` alongside `portfolio-data.js` when adding or changing cases.
- Technology rail: 65 local brand marks, with source information under `vendor/brands/`. Marks identify technologies and do not imply personal endorsements.
- Engineering models: illustrative network topology, camera geometry and optical loss. Existing toolkit calculations remain preliminary estimates.
- Search: keyboard shortcut Ctrl/Cmd + K, project details, disciplines, credentials and pages. No visitor tracking.
- Keep client identities, project drawings and confidential commercial data outside the public portfolio.
- CV and journey film retained.

Run `python tools/check_site.py`, `node tools/check_profile.cjs` and `node tools/check_litardha.cjs` before release.

## V19 Signature Experience — private review

Baseline: official main commit `c57970875de5974e4de2f463e4b7412191ec8cd9` (151 Git blobs checked against the GitHub tree, zero mismatches). This directory is a private V19 preview, not the GitHub Pages production release. No production branch changes are authorized before Ali's review.

- `release19.css`, `release19.js`, `release19-text.js`: responsive navigation, contact, local time, QR/vCard, optional map/location, improved tools UI.
- `engineering-math.js`, `release19-tools.js`: seven standalone calculators plus practical TCO comparison, local opt-in settings and CSV output. Vendor documentation is linked per brand. Planning bitrate assumptions are explicitly separate from measured/vendor data; no proprietary storage-saving percentage is assumed.
- `journey/`: ten chapters, 168 seconds, decoded image preloading and opacity transitions with no animated document scrolling; original project score extended via crossfade.
- `manifest.webmanifest`, `sw.js`: scoped static cache, network-first navigation, cache local assets only, no external tiles or audio ranges. Revise the cache/version when deploying a new release.
- Leaflet 1.9.4 is vendored with its license. OpenStreetMap attribution is visible and tiles load only on request, according to https://operations.osmfoundation.org/policies/tiles/. Geolocation is opt-in, rounded locally, not persisted.
- Preview uses `noindex,nofollow` and the original canonical link. Revisit robots metadata and service-worker version before an approved production release.

Validation: `python tools/check_site.py`, `node tools/check_profile.cjs`, `node tools/check_litardha.cjs`, `node tools/check_v19.cjs`.

### V19.1 Signature Refinement
- V19 core content and visual identity retained; seven engineering destinations, seven calculator destinations and primary pages have independent static URL entrypoints. They share one underlying DOM/controller shell to retain filters, language, theme and interactive features; navigation reveals a single page at a time. Legacy hashes and aliases continue to resolve.
- Profile: full editorial timeline (no hidden mandatory career text), high-contrast day palette and refined portrait/card hierarchy. CV is available in the profile.
- Contact: automatic Leaflet map on entry, Cairo/Jeddah markers, local device time and floating contact menu. Location optional; no new location data retained.
- Calculators: overview catalog with focused route per calculator, compact fields and sticky results on wide screens; formulas and official vendor links collapsed but accessible, estimation cautions still visible.
- Film: audio currentTime is master timeline; visual-only fallback if audio cannot play. Buffering stops visual progression; chapter seek and pause/resume use the same timeline. Existing score retained. All image assets preloaded before play (bounded waiting).

### V19.2 Simplicity & Accessibility
- Profile career credentials occupy a two-column full-width row (one column on small screens), with explicit contrast and no clipped text.
- Engineering overview contains projects and case studies; specialty views share the engineering URL and visible navigation. Old entry URLs remain functional. Tools is a separate principal destination with direct calculator switching.
- Shared bilingual footer provides direct links to 29 destinations including all calculators, profile/CV, film, engineering areas, digital products and contact. Floating contact menu uses labeled pictograms.
- Cache revision 19.2.3. Production repository is not part of this private preview.


## V20.0 — Personal SEO review candidate

- English and Arabic use distinct static URLs, a shared visual template and matching reciprocal hreflang metadata.
- All six primary pages have per-language titles, descriptions and canonical URLs; legacy engineering and calculator aliases canonicalize to their parent routes.
- The home and professional profile identify a single Person with consistent ID and official LinkedIn/GitHub links.
- Sitemap lists the 12 canonical pages. No project-level robots.txt: robots.txt must be at the host root, which this project does not control.
- Google Search Console verification and sitemap submission are separate post-approval actions; no ownership or indexing claims are made.
- The old V19 preview notes above are historical; V20 must NOT be merged or published before Ali's approval.

Development validation (Python 3 and lxml): `python tools/validate-personal-seo.py`.
Keep the static page metadata, `tools/personal-seo.json` and `personal-seo.js` synchronized when changing the SEO identity or routes; this validation checks their agreement. V20 is a review branch only. Browser-based verification is still required before production release.

## V20.2 — Personal Entity & Semantic Search (review candidate)

- Single stable Person ID across every English and Arabic canonical and legacy route. Localized name, confirmed public LinkedIn handle, bilingual counterpart, descriptive identity and existing links and specializations.
- Direct, human-readable identification in the existing home and profile copy; titles and descriptions updated only for profile search intent. No keyword lists, new landing pages, CSS changes, or new tracking.
- Consistent Open Graph site name preference; Google site names are not guaranteed for project subdirectories. No unverified aliases, credentials or private details.
- Static metadata and runtime config stay in sync. Sitemap and Google ownership verification unchanged. No root-host robots policy claimed.
- Cache revision 20.2.0. Review locally using a loopback-only server with X-Robots-Tag noindex; do not deploy or merge this review branch without Ali’s final approval.
- Run the existing checks and the extended personal SEO validator. Search ranking and AI answers require post-approval measurement; this release does not guarantee either.
