# Azamat — Personal Portfolio (TSIS 01)
Original AI-assisted Angular 19 standalone single-page portfolio in 15 languages, with Kazakh, Russian and English as the primary languages. Prototype only; NOT a finished submission. Requires Node.js 22 (e.g. 22.16) and npm. No backend, no authentication, no paid dependencies.

## Run in VS Code / PowerShell
```powershell
npm ci
npm start
```
Open http://localhost:4200. `npm test` runs source/data checks; `npm run build` creates the static release. The supplied package-lock.json is retained; use npm ci for a reproducible install. Build/runtime not verified in the creation environment: npm registry DNS unavailable.

## Portfolio v2.1: personal data and visuals
- `src/app/profile.json`: six real GitHub repository URLs, GitHub/Instagram/Telegram/email links, school and activities. The student confirmed no TikTok profile; it is omitted.
- `src/app/content.json`: 15-language labels, selected project descriptions, coursework and current goals; confirm translations and factual claims before launch.
- `public/assets`: supplied portrait (WebP) and six original SVG interface concepts, explicitly labeled as concepts, not screenshots. Replace them with approved real screenshots if available. No full CV, home address or phone is included.
- Verify every external link and profile in a real browser. High school and three hobbies are confirmed and translated. No separate achievements or organized extracurricular activities were supplied; these empty sections are omitted and remain a content limitation for the rubric. See docs/08-redesign.md for provenance and limitations.

## Deployment (InfinityFree)
1. Register at https://www.infinityfree.com/ and create a free hosting account/subdomain. Do not pay for hosting or a domain.
2. Run `npm run build`. In `dist/portfolio/browser/`, verify `index.html`, CSS, JS and favicon exist. Angular build output may vary; use the directory containing index.html.
3. Upload the CONTENTS of that folder (not src, node_modules, or the browser folder itself) to the subdomain's `htdocs` using File Manager or FTP. Replace default index file if required. This site uses section anchors, not server routes.
4. Enable/verify HTTPS in the account dashboard, follow its certificate instructions if needed. Test the actual HTTPS URL on desktop and mobile, all 15 languages, links, assets, preference and keyboard accessibility.
5. Record final commit, date and screenshots; archive/tag release (`git tag -a v1.0.0 -m "TSIS release"`; `git push origin v1.0.0`). Fill final evidence and documents after actual tests.

## Repository map
`src/app`: Angular component, HTML, CSS, translation dictionary and profile. `src/styles.css`: global tokens/accessibility. `public`: original SVG. `tests`: dependency-free source checks. `docs`: requirements, privacy, design, diagrams, test plan, evidence templates. `AGENTS.md`: instructions for AI.

## Before submission
See docs/07-submission.md. Do not claim teacher approval, manual tests, successful production build, deployment or AI-review findings that did not occur. The initial source checks are not browser tests.

## V3.2 — Claude-based International Edition
- The uploaded Claude Three.js/GSAP/Lenis layout, colors, assets, shaders and six project cards are the base of this edition. No redesign or new runtime dependency was introduced.
- Primary KK/RU/EN buttons plus native selector for tr/de/fr/es/it/pt/zh/ja/ko/ar/hi/uz. Local dictionaries include school, hobbies and metadata. Arabic uses RTL.
- Optional motion toggle remembers the preference, respects system reduced-motion and disposes active animation resources. Three small orbiting crystals, portrait reflection and skill hover accents extend the existing scene. The default appearance is unchanged.
- Install/build/test: `npm ci`, `npm test`, `npm run build`, `npm start`. DNS failure prevented dependency installation in this environment; verify the Angular runtime locally before publishing.
- Vercel: Angular preset, build `npm run build`, output `dist/portfolio/browser`, Node 22. InfinityFree remains the required course hosting.
- See `docs/09-international-3d.md` for changes, license sources and honest verification status.
