# Iteration 3: Internationalization (v2.3)

Student request: retain the three required languages and expand the website to at least 15–20 languages for international visitors.

## Extension requirements
- FR-11: offer 15 language options, including the primary KK/RU/EN quick buttons and a keyboard-accessible select.
- AC-18: Given any section, when a supported language is chosen, then navigation, headings, project descriptions, learning, school, hobbies, privacy, contact labels and metadata use that language; section anchors remain unchanged.
- AC-19: Given a saved supported language, when reloading, then restore the preference and selector; when storage is unavailable or invalid, continue with a safe default.
- AC-20: Given Arabic, when selected, then document direction is RTL; switching to another language returns to LTR.
- NFR extension: no network-based translation service or additional dependency; maintain local dictionaries with the same schema.

## Design and trade-offs
Primary buttons remain visible; the full list uses a native select rather than 15 separate buttons, limiting visual clutter and retaining standard keyboard behavior. Static, AI-assisted translation avoids external requests, but needs linguistic review and maintenance. Arabic uses document direction plus logical CSS and isolated technical text. The decorative concept illustrations and source code snippets are not localized; names and technologies are preserved.

## Evidence
`automated-test-output-v2.3.txt` records the actual source/data suite. An initial run failed because a legacy test assumed every school name had more than 15 characters; Chinese has fewer characters. The test now checks for a nontrivial name and number 7, regardless of script. No browser or hosted evidence is claimed.

| Acceptance | Automated source checks | Manual verification (pending) |
|---|---|---|
| AC-18 | A01, A02 (15 locales), A04, A14–17, A20–21, A23 | Select each locale; check all sections, document title, nav anchors and mobile layout. |
| AC-19 | A08, A20, A24 | Refresh after selecting a non-primary locale; disable storage; try invalid saved value. |
| AC-20 | A22 | Select Arabic, check reading order and layout; switch back to English. |

## Release notes
No teacher approval, production deployment or manual user test was performed in this iteration. All additional translations are AI-assisted drafts; student/native-speaker review is required. The original three dictionaries are preserved. Update the final report, demo and presentation to reflect v2.3 only after actual verification.
