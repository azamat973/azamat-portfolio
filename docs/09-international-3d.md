# V3.2 international enhancement — 3 December 2026

## Provenance and scope
Base: student-supplied `Azamat_Portfolio_v3_3D (2).zip` (Claude-assisted edition). Previous ChatGPT V3 dictionaries supplied the 12 extra languages. Preserve original dark mint/violet visual system, portraits, project previews, layout, Three.js shader scene, GSAP reveals, Lenis scrolling, tilt and layered social icons. This is an incremental improvement, not a new template. No paid service, new runtime package, or new personal claim was introduced.

## Changes and acceptance criteria
| ID | Requirement | Acceptance check |
|---|---|---|
| INT-01 | Three primary buttons and 12 extra languages | KK/RU/EN buttons and native menu select any of 15; reload remembers choice |
| INT-02 | Full local content | Navigation, metadata, school, hobbies, section labels and project descriptions match selected language; Arabic RTL |
| FX-01 | Extend existing WebGL design | Three small orbiting crystals and subtle portrait/skill hover effects; original scene retained |
| FX-02 | Motion preference | Pause button stops animation, restores readable content and native cursor; resume works; setting survives reload; system reduced motion takes priority |
| FX-03 | Dependability | Offscreen/hidden-tab rendering pauses; WebGL failure shows CSS fallback; language changes preserve project DOM and refresh scroll geometry |
| SEC-01 | Link handling | All-repositories link goes through the existing HTTPS URL guard |

## Test status
`npm test` checks local data/schema, source wiring, links and cleanup patterns. These checks do not execute Angular templates or WebGL. Actual result: see `automated-test-output-v3-international.txt`. Global TypeScript transpilation checks syntax only, not dependency types. `npm ci` attempted but npm registry lookups failed with EAI_AGAIN; Angular production compilation and browser runtime remain pending. Native-speaker review of additional translations is pending. No deployment, teacher approval or manual user testing is claimed.

## Manual verification before submission
1. `npm ci`, `npm test`, `npm run build`, `npm start` using Node 22. Check browser console and shader rendering.
2. Test all 15 languages at 360, 768 and 1440px; especially Arabic, Japanese and long German strings. Verify metadata, reload persistence and no horizontal overflow.
3. Pause/resume while at the top and after scrolling; verify content remains readable, custom pointer accent disappears and preferences survive reload. Test system reduced motion, WebGL unavailable, switching languages mid-scroll and hidden tabs.
4. Check navigation, focus, all project/social links, actual HTTPS hosting and at least one external manual tester. Capture real evidence. InfinityFree is mandatory for TSIS; Vercel may be additional.

## License and asset notes
No additional packages or downloaded graphics. Original supplied portrait and SVG concept illustrations are retained; confirm permission and concept labels before publishing. Existing libraries: Angular and Three.js (MIT), Lenis (MIT), GSAP (check its applicable license at https://gsap.com/standard-license/), TypeScript (Apache-2.0). Sources: https://github.com/angular/angular, https://github.com/mrdoob/three.js, https://github.com/darkroomengineering/lenis, https://github.com/greensock/GSAP. Refer to installed package licenses and lockfile for exact versions and notices. Existing social marks represent the respective services, not endorsement. Original assignment docs are historical; final report and traceability must reflect V3.2 and actual launch evidence.
