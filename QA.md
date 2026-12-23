# QA report

## Local verification

- Production build: passed (`npm run build`).
- Unit tests: 7 passed, 0 failed (`npm test`).
- Chromium interface tests: 7 passed, 0 failed (`npm run test:e2e`).
- Lint: passed with two React hook dependency warnings.
- Viewport overflow checks: 360, 390, 768, 1024, 1440 px passed.
- Desktop and mobile screenshots: `artifacts/desktop.png`, `artifacts/mobile.png`.
- Visual review: RTL layout, hero scatter plot, navigation, and cards render legibly on desktop. Mobile screenshot captured for review.

## Known limitations

- The five mini games use compact educational datasets. Guess the Digit uses a small set of pixel patterns and Euclidean pixel distance; it is educational rather than a full OCR model.
- The question bank has 105 distinct prompts and valid answer indices. Answer accuracy was reviewed for representative math and theory examples, but individual manual review of every prompt remains desirable.
- Speed Challenge uses an elapsed-time clock for question advancement; browser throttling may affect exact update cadence, while elapsed time remains authoritative.

## Published site

- GitHub Actions run `51263899333`: completed successfully.
- GitHub Pages: HTTP 200 at `https://ish3-is.github.io/MLCh5/`.
- Live Chromium check at 390 px: page title and lab loaded, no page errors, no horizontal overflow.

