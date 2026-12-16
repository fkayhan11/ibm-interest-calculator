# Simple Interest Calculator

A small interest calculator web app built with vanilla JavaScript and bundled with Vite.

This project started as the Simple Interest Calculator assignment from the IBM HTML, CSS, and JavaScript basics course. After completing the original requirements, I refactored the code into ES modules and expanded it into a standalone local project.

## What was added

- Separated the math, validation, and currency formatting (`src/calculator.js`) from the DOM logic (`src/main.js`).
- Added an annual compound interest mode alongside simple interest, with a note comparing the two totals.
- Added a year-by-year breakdown table and a principal-to-interest ratio bar.
- Added currency formatting for USD, EUR, TRY, and GBP via `Intl.NumberFormat`.
- Replaced `alert()` validation with inline error messages and added unit tests using `node:test`.

## Running locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Other scripts:

- `npm test` — runs unit tests in `tests/`
- `npm run build` — outputs the production bundle to `dist/`
- `npm run preview` — serves the production build locally

## License

Apache-2.0. See [LICENSE](LICENSE).
