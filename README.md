# Simple Interest Calculator

A web-based interest calculator built with vanilla JavaScript, HTML5, and CSS3, bundled with Vite for local development and production builds.

## Background

This repository began as the Simple Interest Calculator assignment from the IBM HTML, CSS, and JavaScript basics course (`vftvk-Simple-Interest-Calculator-master`). After completing the core coursework requirements, the codebase was refactored into modular ES modules and extended with additional financial calculation features, automated unit tests, and a responsive interface.

### Enhancements Over the Course Template

- **Modular architecture**: Separated pure financial calculations and validation (`src/js/calculator.js`) from DOM bindings (`src/js/main.js`) and stylesheets (`src/styles/main.css`).
- **Simple and compound interest**: Added an annual compounding mode alongside the original simple interest formula, with a live comparison note between both methods.
- **Year-by-year breakdown**: Generates an itemized schedule showing starting balance, interest earned, and ending balance for each year through maturity.
- **Multi-currency formatting**: Formats monetary values using `Intl.NumberFormat` across USD, EUR, TRY, and GBP.
- **Inline validation and accessibility**: Replaced blocking `alert()` dialogs with inline validation messages, semantic form labels, and `aria-live` result regions.
- **Automated testing**: Added unit tests for input validation, simple/compound calculations, and currency formatting using Node's built-in test runner.

## Project Structure

```text
simple-interest-calculator/
├── public/
│   └── favicon.svg
├── src/
│   ├── js/
│   │   ├── calculator.js    # Core formulas, validation, and formatting
│   │   └── main.js          # UI state and DOM event handlers
│   └── styles/
│       └── main.css         # Responsive layout and component styles
├── tests/
│   └── calculator.test.js   # Unit tests (node:test)
├── index.html
├── package.json
├── LICENSE
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation and Local Development

```bash
git clone <your-repository-url>
cd simple-interest-calculator
npm install
npm run dev
```

The development server starts via Vite and opens the application in your default browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with hot module replacement |
| `npm run build` | Bundles the application into `dist/` for production |
| `npm run preview` | Serves the production build locally for verification |
| `npm test` | Runs the unit test suite via `node --test` |

## License

This project is licensed under the Apache License 2.0. See [LICENSE](LICENSE) for details.
