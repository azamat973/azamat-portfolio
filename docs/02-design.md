# Design and architecture
Sitemap: Home → Education → Learning → Projects → Activities → Future → Contact. These are sections of a single page, not seven server routes. All are reachable via anchors. Header remains visible and includes language controls. See editable Mermaid diagrams.

Desktop low-fidelity wireframe:
```
+------------------------------------------------------------+
| AA.  Education Learning Projects Activities Future  KK RU EN |
+-----------------------------------------+------------------+
| Intro / headline / actions              | Original graphic |
+-----------------------------------------+------------------+
| Education timeline         | Learning and skills          |
+------------------------------------------------------------+
| Projects: card              card              card        |
+------------------------------------------------------------+
| Activities                  | Future plan                 |
+------------------------------------------------------------+
| Contact / privacy                          Back to top     |
+------------------------------------------------------------+
```
Mobile low-fidelity wireframe:
```
+----------------------+
| AA.       KK RU EN   |
| wrap navigation      |
+----------------------+
| Intro / actions      |
| Original graphic     |
| Education            |
| Learning             |
| Project cards        |
| Activities / Future  |
| Contact / privacy    |
+----------------------+
```
Architecture: Angular standalone AppComponent; pure JSON translation dictionaries and profile configuration; reusable project cards via Angular @for; CSS Grid/Flexbox; semantic sections. A language change updates Angular state, document lang, title, description, and localStorage preference. Storage exceptions are caught. All public content ships in the browser bundle; no private content is stored. No backend or authentication. Contact uses an approved external professional URL only; no form or personal data collection.

Decision D1: static single page instead of Angular Router / backend. Benefits: free static hosting, no deep-link rewrite or API maintenance; trade-off: fewer separately indexed pages. D2: JSON dictionaries instead of a translation service: reliable offline translations, no API credentials; trade-off: manually maintain all languages. D3: no login/form: smaller attack surface; trade-off: cannot collect messages directly, external professional contact required. D4: CSS/SVG original design, no stock images or external fonts: no image attribution or font request; trade-off: no personal portrait until voluntarily supplied.
Reuse: Angular (MIT), RxJS (Apache-2.0), tslib (0BSD), Zone.js (MIT), TypeScript (Apache-2.0); verify actual installed license files and transitive dependencies after npm install. Site source is student coursework; no third-party visual assets used. Original monogram SVG/CSS created with AI assistance.

## Iteration 2 update
Dark developer visual system; hero portrait inside a code-window panel; stack chips and six responsive project cards before Education and Learning; social links in hero/contact; external HTTPS URLs and restricted mailto links. The sitemap still uses anchors and the same translation mechanism. Local SVG concepts and WebP portrait replace the previous abstract hero. See 08-redesign.md.

## Final candidate ordering
Home → technology stack → Projects → Education → Learning → Interests → Future → Contact. One page with anchor IDs; the portfolio is not a routed multi-page application.


## v2.3 extension
The original three languages remain mandatory and primary; 12 more locales were added. See `10-internationalization.md` for FR-11, AC-18–20, design trade-offs, and updated source test evidence. Earlier records are historical.
