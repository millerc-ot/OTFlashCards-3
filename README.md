# Old Testament Literature · Spring 2027

Dr. Chris Miller · Cedarville University · Tuesday and Thursday

| Canvas resource | Scope |
| --- | --- |
| [Flashcards for Celebration #1](https://millerc-ot.github.io/OTFlashCards-3/celebration-1/) | Genesis through Joshua |
| [Flashcards for Celebration #2](https://millerc-ot.github.io/OTFlashCards-3/celebration-2/) | Judges through Isaiah |
| [Flashcards for Celebration #3](https://millerc-ot.github.io/OTFlashCards-3/celebration-3/) | Jeremiah through the end |

Keep these folder addresses in Canvas. Open links in a new browser tab for consistent local storage and printing. This is a static GitHub Pages site. Each deck has its own HTML entry point, 120 cards and separate progress. The [project record](PROJECT_STATUS.md) lists the inventory, decisions and tests.

## Studying

Select a book, theme, visual set or saved list. Search examines both faces. Recite your answer, reveal it, then choose **Missed** or **Got it**. The latest rating counts toward progress. Tap a figure to enlarge it. Hidden labels stay covered until you reveal the answer. After reveal, expand a notes illustration to see the whole drawing.

Use **Space** to reveal, **1** to mark missed, **2** to mark known, the arrow keys to navigate, **S** to bookmark, **/** to search and **Esc** to close a dialog. Focused controls also support their standard keyboard actions.

**Timed exam** uses the current selection. Choose a length, a time limit and whether to shuffle. Scoring is by self-assessment. The clock continues across a reload. Unanswered items count as missed. **Print review sheet** prints the current selection in the current order, either as a worksheet or with answers and lecture citations.

## Professor workflow

1. Open the deck and choose **Professor mode**. Flag cards with the pennant. **Flagged** narrows the view to that list. Reveal a card to see its ID and reference, including hidden slides.
2. Edit, add or delete locally. Verify the question, answer, slide numbers and any retained image together. Keep stable card IDs for the same concepts. Clear reviewed flags before making a final export.
3. **Export deck** saves a JSON draft with cards, citations and unresolved flags. Keep the export private. **Undo edits** restores the published deck in this browser. Export first.
4. On a working branch, run the dry run below. Review the diff against the PowerPoint. For substantive theological changes obtain Dr. Miller’s explicit approval for the final wording and keep a dated record with the reviewed file digest. If the export changes, repeat review. Replace the example values with the actual reviewed digest and a reference to the approval kept privately.

~~~sh
python3 scripts/review.py ../review.json
python3 scripts/review.py ../review.json --apply-reviewed-sha256 "$REVIEWED_SHA" --approval-record "$APPROVAL_REFERENCE"
~~~

The second command requires a matching digest, a nonempty approval reference and no outstanding flags. It edits a working copy only. A maintainer verifies the approval record. Nothing in the browser can publish or alter the class copy. Drafts, progress, flags and saved lists live in this browser on this device. Browser storage can be cleared, and local edits can continue to override later releases.

## Detecting and reviewing source revisions

Keep the instructor inventory folder outside the Pages repository. Set **OT_INVENTORY** to that directory, or place it beside the checkout under **private-inventory**. It contains drive.json with private file and folder identifiers, exact titles and checksums, and slides.json with slide fingerprints. Never commit these, source documents, private evidence, credentials or professor exports. The public catalog contains course labels, lecture keys and information used for slide validation. P identifiers refer to presentations and N identifiers to notes. The card revision records the checksum of its primary source. Visual records carry their own revision, page or embedded media path, or geography feature ID.

Before each term and after revising lectures, use either of these read-only comparisons. The first reads a short-lived read-only Google Drive token from the environment. The second uses an independently refreshed Drive listing. For each item in that JSON array provide id, title, folder, sha (the Drive SHA-256 checksum), size and modified_time. Use the three course folders and include PPTX and Full Notes PDF files. Keep any downloads and audit output outside the repository.

~~~sh
python3 scripts/compare.py --save-snapshot ../current.json --files ../originals
python3 scripts/compare.py --snapshot ../current.json --files ../originals
~~~

Exit 0 means the file IDs, names, folders and checksums match. Exit 2 identifies items requiring review. Each report lists linked cards. With the matching current PPTX in the downloads folder it also compares slide XML, notes, diagrams and media in PowerPoint order. Review linked cards even when only a theme, layout or timing changed. File replacements, moves and new sources require explicit mapping by a maintainer. Keep each existing source key with its original teaching unit.

For a changed source with the same ID, prepare one revision at a time. The following example expects a changed P01 file and a new destination. For notes supply the verified final page number with the additional option **--pdf-pages**.

~~~sh
python3 scripts/revision.py P01 ../current.json ../originals/revised.pptx ../proposal
~~~

1. Inspect the private proposal. Every linked card is flagged. Check each against the revised PowerPoint including renumbered slides, hidden slides and graphics. Use the PDFs only to clarify or illustrate the lecture. Adjust the affected records in review.json, resolve flags individually and obtain professor approval before applying substantive changes.
2. If an image changed, extract the cited media member from the PPTX or render the notes’ illustrated final page with Poppler at 2200 pixels on the long edge, JPEG quality 92. The slide images use PNG or WebP at original dimensions. Confirm width, height, alt text and any crop and mask rectangles, which are percentages of the full page in left, top, width, height order. Update the corresponding SHA-256 entry in sources/assets.json. Review both faces visually.
3. In the working branch copy only the reviewed citations.json from the proposal into sources. Point OT_INVENTORY to the private proposal and use the review commands above with its review.json. Rebuild, compare the full diff and test. Retain the previous private baseline for rollback. Promote the proposed drive.json and slides.json together in the private inventory only after the review passes.
4. Commit the reviewed changes in this repository. Publish from main at the repository root. Do not change the three celebration paths. Check the Pages build and rerun the HTTPS checks. For rollback revert the relevant release commit or commits, then restore the matching private baseline. Preserve history.

## Rebuilding and testing

The apps run without a build server. To preview locally, open index.html or run a local HTTP server in the project directory. The maintenance scripts use Python 3.10 or later. The browser suite uses Node, Playwright and installed Chrome. The HTTPS checker uses curl.

~~~sh
python3 scripts/build.py
python3 scripts/verify.py
python3 scripts/maintenance_test.py
python3 scripts/evidence.py --files ../originals --evidence ../instructor-review.local.html
node scripts/browser.cjs
python3 scripts/published.py
node scripts/browser.cjs https://millerc-ot.github.io/OTFlashCards-3/
~~~

The first two commands work from a public checkout. Supply the private inventory for the full source audit and maintenance tests. Evidence generation additionally needs exact original files named as in Drive, or a private JSON object mapping source keys to local paths supplied with **--paths**. It creates a searchable private review with each card and its cited slide text. Check image-only slides in the original presentation. The browser test uses an isolated session and changes only its own test data.

The geography source files and six basemap layers are copied from [the original geography revision](https://github.com/millerc-ot/ane-geography/tree/bed2db66afa05cece3f2e6f0e209a7d63f4efb77). The app projects the original features over the imagery and reveals labels and teaching text. Keep updates confined to this flashcard repository.
