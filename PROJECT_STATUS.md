# Spring 2027 Old Testament Literature

Dr. Chris Miller · Cedarville University · Tuesday and Thursday

## Release record · December 14, 2026

| Canvas resource | Scope | PowerPoints | Full Notes | Cards | Visuals | Maps included in visuals |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| [Flashcards for Celebration #1](https://millerc-ot.github.io/OTFlashCards-3/celebration-1/) | Genesis through Joshua | 10 | 12 | 120 | 26 | 11 |
| [Flashcards for Celebration #2](https://millerc-ot.github.io/OTFlashCards-3/celebration-2/) | Judges through Isaiah | 12 | 12 | 120 | 18 | 2 |
| [Flashcards for Celebration #3](https://millerc-ot.github.io/OTFlashCards-3/celebration-3/) | Jeremiah through the end | 12 | 11 | 120 | 17 | 3 |

## Source and editorial record

- The private Drive inventory lists 34 presentations and 35 PDFs with SHA-256 digests. The working originals matched all 69 digests. All 1,412 slides were indexed in PowerPoint order, including hidden slides. The private slide inventory records the fingerprints. [Public citation labels](sources/citations.json) identify each lecture and illustrated note.
- Each question and answer was written against the cited lecture. The Full Notes supply illustrations and clarification. The 61 visual prompts use 32 illustrated final pages for 35 questions, 10 embedded PowerPoint images and 16 map questions. The complete slide-text review file is kept outside the public site.
- Content follows the slides where filenames differ. P27 teaches Joel, Habakkuk and Obadiah despite its filename. A total of 31 cards cite one or more hidden slides, distributed 1, 13 and 17. Professor Mode identifies these after reveal. Retain the distinction when revising the taught scope.
- Checkpoints include the curse in Ecclesiastes, the theology of the Psalter and its messianic readings, repentance and exile in 1 Kings 8, the New Covenant in Jeremiah 31, and the court, Son of Man and seventy sevens in Daniel 7 and 9.
- Maps, geometry, projection and instructional entries are pinned to [ane-geography at bed2db6](https://github.com/millerc-ot/ane-geography/tree/bed2db66afa05cece3f2e6f0e209a7d63f4efb77). The original project remains independent and unchanged.

## Technical decisions and checks

- The three static apps share local scripts and styles. The deck ID separates browser storage. Timed practice is self-scored. Missed and unanswered questions can be retried. Clearing site data clears progress and local drafts.
- Professor Mode is a local editing workspace on a public site. Anyone may edit their own browser's copy. Only a maintainer can release a reviewed deck. Export before clearing storage or changing computers.
- Browser checks cover every question and answer, book and theme, reveal, search, saved and missed lists, shuffling, keyboard shortcuts, timed scoring and expiration, reload, editing, flags, export, deletion, reset and printing. Layout checks use widths of 320, 390, 768, 820, 1024 and 1440 pixels in Chrome. All visual fronts and backs were inspected, with crops and covers adjusted.
- The source audit checks slide bounds, hashes, embedded media and coverage. Maintenance tests simulate changed, missing and additional files, plus the export approval and checksum gates. These tests check traceability and software behavior. The professor decides substantive theological revisions.
- The predecessor is [a3d847e](https://github.com/millerc-ot/OTFlashCards-3/commit/a3d847e64bf84059fb17bb436fcbc019cfe75186). Preserve its history and all three permanent folder paths.

## Deployment and maintenance

- All three permanent HTTPS addresses passed the complete browser suite after GitHub Pages deployed the decks. All 62 application and asset responses matched the release files. The revised public citation bundle also passed local testing. The former MWF pages now lead to a three-deck index.
- The initial runtime included file and folder identifiers. The corrected public bundle uses course labels and contains no Drive identifiers. The previous revision remains in Git history. Drive permissions were checked without changes. Keep the raw inventory, slide fingerprints and full instructor review outside the site.
- The [maintenance guide](README.md) covers revision detection, private review proposals, professor approval and publication. A simulated single-slide change was isolated to its slide and all linked cards were flagged. Both local and public-only verification modes were exercised.
- Ongoing work consists of checking for source revisions before each term and after lecture edits, reviewing the affected cards and updating this record. The manual Drive snapshot comparison was tested. The optional live token method needs a separate read-only token. There is no background synchronization.
- Direct Canvas editing is outside this release. Use the three resource links above. Browser testing used simulated mobile widths and desktop Chrome. No student data is sent to a server by the app.
