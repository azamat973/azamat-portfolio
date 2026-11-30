# Traceability and test plan
A01–A16 source/data checks: run `npm test`; see automated-test-output.txt. These checks are not end-to-end browser tests. All manual tests below remain Pending until actually executed. Use one independent participant for manual usability testing, record consent, date, browser, viewport, outcome, screenshot name, defect and retest. Record PASS only after actual execution.

| Test ID | AC | Procedure / expected | Status |
|---|---|---|---|
| T01 | AC-01 | Load home, see name, introduction, selector | Pending |
| T02 | AC-02 | Click all 6 header anchors, footer and hero links; correct section visible | Pending; A03 checks targets only |
| T03 | AC-03 | Check KBTU, major, verified school in each language | Pending browser check; school supplied; A14 static evidence |
| T04 | AC-04 | Check 6 learning topics, descriptions and technology tags | Pending |
| T05 | AC-05 | Check real interests, hobbies, achievements and activities | Partial content: hobbies supplied; A15/A16 static evidence; no separate achievements/activities provided; browser check pending |
| T06 | AC-06 | Review project cards and test approved link if enabled | Pending |
| T07 | AC-07 | Confirm future plan is accurate and translated | Pending |
| T08 | AC-08 | In Projects switch KK→RU→EN→KK; text, html lang, title, meta and location correct | Pending; A01–A04 partial static evidence |
| T09 | AC-09 | Open contact and privacy; professional link opens intended profile | Pending: GitHub, Instagram, Telegram, email now configured; verify destinations |
| T10 | AC-10 | Reload after language change; block storage or use private mode; no crash | Pending; A08 partial |
| T11 | AC-11 | 360×800, 390×844, 768×1024 and 1440×900; no clipped or horizontal overflow | Pending |
| T12 | AC-12 | Tab from start, use skip link and language buttons with keyboard; focus visible; check contrast with accessibility tool | Pending; A05/A06 partial |
| T13 | AC-13 | Independent participant finds school and changes language unaided; collect feedback | Pending |
| T14 | AC-14 | Review all source, public content, repository and HTTPS certificate; no secrets | Pending; A07/A09 partial |
| T15 | AC-15 | Run production build; check initial bundle <1MB and Network panel on hosted site for failed assets | Blocked: npm DNS in creation environment |
| T16 | AC-16 | Modify a translation locally and run npm test; revert test edit | Pending; source suite executed separately |
| T17 | AC-17 | Repeat T02 and T08 in Chromium and Firefox | Pending |
| T18 | AC-02,08,11,14,15 | On deployed HTTPS URL repeat navigation, languages, mobile, certificate, assets and links | Pending deployment |
| T19 | AC-09,14 | Enter invalid/missing contact URL in local config; site does not generate unsafe link | Pending; static A07 partial |

Forms: excluded by design; no form or authentication. Error handling covered by T10, T19 and hosting/asset checks. Add screenshots of desktop and mobile; use DevTools Application/Network/Accessibility panels, plus actual hosted URL.

## Defect log (real defects only)
| ID | Observed | Severity | Fix | Retest |
|---|---|---|---|---|
| ENV-01 | npm view could not resolve registry.npmjs.org (EAI_AGAIN) | Blocker for local Angular build in creation environment | Run npm install/build on student's machine with network access | Pending |

Manual participant: pending. Browser tests: pending. Deployment tests: pending. Do not submit this draft as final evidence.

Iteration 2: 15 source/data checks pass; see automated-test-output.txt. Test every selected project link and contact link independently, verify portrait loads, and TikTok omitted as student confirmed no account.

Version 0.2.1: A14–A16 added to check school, hobbies and omission of unsupported entries. See updated automated-test-output.txt; no new browser or hosted results claimed.

## Candidate v2.2 (2026-11-30)
Fresh npm test: 21/21 passed, 0 failed. A17–A19 cover localized index labels, guard usage and unused configuration. Build remains blocked by npm registry DNS (EAI_AGAIN) in document creation environment. No runtime/browser/hosted results asserted.


## v2.3 extension
The original three languages remain mandatory and primary; 12 more locales were added. See `10-internationalization.md` for FR-11, AC-18–20, design trade-offs, and updated source test evidence. Earlier records are historical.
