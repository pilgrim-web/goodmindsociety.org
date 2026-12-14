# Naranhi 1.4 Beta release checklist

## Completed

- Located the original standalone `Naranhi-1.4-Beta.html` in Downloads. The candidate is 6,019,350 bytes and its SHA-256 matches the supplied companion checksum.

  ```text
  69ad0fae04f0c3c926b453fc03acf2b4f9b4d54f52a8b395e7ca191e455109f8
  ```

- Reviewed the HTML, client-side scripts, rendering and local storage paths, JSON backup flow, optional PBKDF2/AES-GCM vault and external navigations. The candidate contains inline CSS and JavaScript, compressed Bible and lexical data, an embedded WebP, and inline icons. The visible source uses system font stacks and names no bundled font or external runtime library. Provenance for the embedded artwork and icon sources still needs confirmation.
- Headless Chrome on macOS opened `file://` in an offline context, rendered two editions in parallel, opened a word-lookup dialog, and preserved a synthetic note across reload with zero HTTP requests. The checkout and email links within the candidate were outside this offline test. The Linkers page advertises a free future release and the file remains outside `public/` and Git.
- The candidate identifies Good Mind Society as credited software owner. The proposed individual developer credit remains unverified in the candidate and site source.

## Content clearance

| Component | Evidence and release decision |
| --- | --- |
| Korean Revised text | The Korean Bible Society claims the 1961 Korean Revised Version. Identify the bundled source and edition by dated reference and obtain the rights holder’s permission if required. A source aggregator is insufficient evidence. [Korean Bible Society copyright notices](https://bible.bskorea.or.kr/copyright_notice) |
| Bible in Basic English | eBible describes the 1965 distribution as public domain in the United States. Confirm that the bundled text matches the relevant edition and that release territories are covered. [Bible in Basic English source notice](https://ebible.org/pdf/engBBE/engBBE_all.pdf#page=2) |
| Chinese Union Version and pinyin | Identify the edition, source commit and simplified-script transformation. Distinguish the original Union Version from revised or separately licensed digital editions. Identify the pinyin data or algorithm source. |
| Versión Biblia Libre 2025 | Upstream grants CC BY-SA 4.0 with attribution and change disclosure. The candidate credits the authors and identifies repacking and editorial changes. Verify the exact release and notices, and retain downstream terms. [VBL source license](https://ebible.org/spavbl/copyright.htm) |
| SBL Greek New Testament and MorphGNT | The current SBLGNT release is CC BY 4.0. MorphGNT separately identifies its morphological material under CC BY-SA 3.0. Record the exact snapshots and modifications and retain both sets of notices. [SBLGNT upstream](https://github.com/Faithlife/SBLGNT) · [MorphGNT source](https://github.com/morphgnt/sblgnt) |
| WordNet 3.0 | Candidate includes the Princeton notice. Match the lexical snapshot and retain the complete applicable notice. [Princeton WordNet license](https://wordnet.princeton.edu/license-and-commercial-use) |
| CC-CEDICT and Wiktionary via Kaikki | Confirm dump dates and component-level attribution for adapted entries, including where contribution histories or additional terms apply. Preserve share-alike terms for the adapted material. [MDBG CC-CEDICT](https://www.mdbg.net/chinese/dictionary?page=cc-cedict) · [Kaikki dictionary sources](https://kaikki.org/dictionary/) |
| Strong’s Greek Dictionary, cover image and icons | Match the exact dictionary snapshot and its notices. Verify artwork and icon authorship or license and retain any required attribution. [OpenScriptures Strong’s source](https://github.com/openscriptures/strongs) |

## Release blockers and unverified tests

- The plaintext import path can update notes before a later bookmarks or comments write fails. The vault can race across tabs because its comparison and write are separate. Validate record schemas consistently on import and unlock, and test atomic persistence, corrupted inputs, repeated imports, vault locking and concurrent saves.
- The candidate’s embedded download link targets a separate `New-Testament.html` and offers it as version 1.3. Remove or update that stale link before releasing version 1.4.
- Speech selection lowercases installed voice language tags and compares them with mixed-case locale strings. Normalize both before comparison and test with installed local voices. Speech playback was not part of the offline test.
- Finish a four-language and full book/lexicon regression run. Verify Safari, Edge, Windows and mobile storage and offline compatibility before listing them as supported.
- Check the candidate’s own contact and donation references with the owner before publication. The main site retains the existing Stripe destination, and this review did not endorse any different destination in the candidate.

## Owner approval and distribution

- Clear each license row, verify the proposed individual credit, confirm the release contact and approve the final byte-for-byte artifact.
- Recompute SHA-256 on the approved file and its downloaded copy. Serve it from an attachment URL with `Content-Disposition: attachment`, an explicit filename, `application/octet-stream`, and `nosniff`. Prefer an isolated download origin or use the sandboxed attachment route. Verify the actual deployed headers before adding the link and checksum to the four localized pages.
- Add the delivery headers only when the approved file is deployed. The local trial of a wildcard attachment header applied it to 404 responses, which triggered a download of the error page. Use an exact path for the approved filename and enforce `sandbox; default-src 'none'; frame-ancestors 'none'` if serving it through the site’s static deployment.
- Leave the free download and checksum off the public page until the approved bytes are available. The public release must be available without a donation or registration.
