# Requirements baseline — TSIS 01
Draft prepared before implementation, 2026-11-30. Student approval and teacher feedback pending. All acceptance criteria remain unverified until their tests are executed.

Audience: teachers, classmates and potential professional contacts. Goals: learn about the student, browse learning and projects, switch language and find a safe professional contact channel. Scope: a public, static Angular single-page portfolio with section navigation. Constraints: three complete languages (kk, ru, en), InfinityFree free HTTPS subdomain, no paid service, privacy-first, original work. Exclusions: login, database, private photos, contact form and server-side processing. Risks: translation errors, oversharing, dead links, mobile overflow, AI hallucination, unavailable hosting, unconfirmed profile data. Mitigation: student confirmation, static data, manual review, responsive tests, verified link, versioned source, launch checklist.

| ID | Requirement | Acceptance criterion | Priority |
|---|---|---|---|
| FR-01 | Home introduction | AC-01: Given home, when loaded, then name, introduction and language selector appear. | Must |
| FR-02 | Section navigation | AC-02: Given any section, when a navigation link is selected, then its target is reached. | Must |
| FR-03 | Education | AC-03: Given education section, when opened, then KBTU, major and verified high-school information are shown. | Must |
| FR-04 | Learning portfolio | AC-04: Given learning section, when opened, then subject descriptions and skills appear. | Must |
| FR-05 | Activities and achievements | AC-05: Given activities, when viewed, then verified interests, activities and achievements are visible. | Must |
| FR-06 | Projects | AC-06: Given projects, when viewed, then project summaries and only approved links appear. | Must |
| FR-07 | Career plans | AC-07: Given future section, when viewed, then career goals are presented. | Must |
| FR-08 | Multilingual switch | AC-08: Given any section, when KK/RU/EN is selected, then all essential text and metadata change without changing the section. | Must |
| FR-09 | Contact and privacy | AC-09: Given contact section, when opened, then a verified professional contact channel and privacy statement appear. | Must |
| FR-10 | Language preference | AC-10: Given a chosen language, when reloaded, then it persists when browser storage is available; if blocked, the site still works. | Should |
| NFR-01 | Responsive layout | AC-11: Given 360px and 1440px widths, when rendered, then no horizontal overflow and navigation remains usable. | Must |
| NFR-02 | Accessibility | AC-12: Given keyboard navigation, when tabbing, then focus is visible, skip link works and headings/labels are meaningful. | Must |
| NFR-03 | Usability | AC-13: Given a first-time visitor, when asked to find education or language selector, then they can do so unaided. | Must |
| NFR-04 | Privacy/security | AC-14: Given source and deployed website, when inspected, then no credentials/private identifiers or unnecessary personal data appear and HTTPS is used. | Must |
| NFR-05 | Performance | AC-15: Given production build, when built, then initial bundle is under 1 MB; hosted page loads without failed essential assets. | Should |
| NFR-06 | Maintainability | AC-16: Given a developer, when changing a translation, then it is editable separately from presentation and automated content checks pass. | Must |
| NFR-07 | Compatibility | AC-17: Given Chromium and Firefox, when core flows run, then navigation and language selection work. | Must |

## User stories (Given / When / Then)
| ID | Story | Acceptance criteria |
|---|---|---|
| US-01 | As a teacher, I want to understand the student's background. | AC-01, AC-03 (see exact G/W/T above) |
| US-02 | As a recruiter, I want to see relevant skills and projects. | AC-04, AC-06 |
| US-03 | As a classmate, I want to learn about activities and career plans. | AC-05, AC-07 |
| US-04 | As a multilingual visitor, I want to switch language without getting lost. | AC-08, AC-10 |
| US-05 | As a mobile visitor, I want easy navigation. | AC-02, AC-11, AC-13 |
| US-06 | As a keyboard user, I want accessible navigation and safe contact. | AC-09, AC-12, AC-14 |
| US-07 | As a maintainer, I want to update content without breaking the UI. | AC-15, AC-16, AC-17 |

## Prioritized backlog and iterations
Iteration 1 (Nov 30–Dec 2, proposed): approve scope and content (P0), design diagrams (P0), build initial Angular shell and three-language content (P0), local prototype (P0). Iteration 2 (Dec 3–6, proposed): confirm missing content/contact (P0), accessibility and responsive checks (P0), manual testing (P0), agentic review/corrections (P0), deploy and tag (P0), report/evidence/demo/presentation (P0). Optional animation polish (P2).

## Teacher checkpoints — fill only after actual feedback
| Checkpoint | Evidence | Actual feedback and change |
|---|---|---|
| 1 Requirements | This document | Pending |
| 2 Design | Design file, diagrams | Pending |
| 3 Prototype | Local screenshot/repository | Pending |
| 4 Quality | Test results, review | Pending |
| 5 Launch | HTTPS, release, demo | Pending |


## v2.3 extension
The original three languages remain mandatory and primary; 12 more locales were added. See `10-internationalization.md` for FR-11, AC-18–20, design trade-offs, and updated source test evidence. Earlier records are historical.
