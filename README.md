# Azamat — Personal Portfolio (TSIS 01)
Original AI-assisted Angular 19 standalone single-page portfolio with 15 built-in languages (Kazakh, Russian and English remain primary). Prototype only; NOT a finished submission. Requires Node.js 22 (e.g. 22.16) and npm. No backend, no authentication, no paid dependencies.

## Run in VS Code / PowerShell
```powershell
npm install
npm start
```
Open http://localhost:4200. `npm test` runs source/data checks; `npm run build` creates the static release. Commit the generated package-lock.json after successful installation. Build/runtime not verified in the creation environment: npm registry DNS unavailable.

## Portfolio v2.1: personal data and visuals
- `src/app/profile.json`: six real GitHub repository URLs, GitHub/Instagram/Telegram/email links, school and activities. The student confirmed no TikTok profile; it is omitted.
- `src/app/content.json`: complete kk/ru/en labels, selected project descriptions, coursework and current goals; confirm translations and factual claims before launch.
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

## v2.2 candidate review corrections
Seven localized section index labels, HTTPS guard for the all-repositories link, removal of unused projectUrl; 3 regression checks. See docs/09-agent-review.md and THIRD_PARTY_NOTICES.md. Student must build and retest this candidate before release.

## v2.3 internationalization
- Primary buttons: KK, RU, EN; native accessible language selector lists all 15 languages by their own names.
- Additional languages: Turkish, German, French, Spanish, Italian, Portuguese, Simplified Chinese, Japanese, Korean, Arabic, Hindi, Uzbek.
- Translation dictionaries, profile school and hobbies, page title, description, email label and section labels are local. No translation service, API key, third-party request or new dependency. Proper names, product names, technology terms and decorative code/artwork may remain in their original language.
- Arabic uses RTL document direction; all other languages use LTR. Language preference is preserved when localStorage is available.
- `npm test` runs 38 source/data checks. Browser behavior, production build, all script rendering, and native-speaker translation review remain to be verified. See `docs/10-internationalization.md`. Previous report/presentation and deployment records refer to v2.2 and should be updated before final submission.
