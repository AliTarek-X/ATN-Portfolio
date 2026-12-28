# ATN Portfolio

Professional portfolio for Ali Tarek Nasr — ELV & Integrated Technology Solutions Engineer. Systems design, technical pre-sales, smart automation and independent digital products. The portfolio headline describes his professional specialization; career history preserves the actual job titles.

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
| `app.js` | Navigation, project filtering, vendor selection, engineering canvas, tender calculator and Quran audio |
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
