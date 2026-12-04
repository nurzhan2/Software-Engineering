# Smart Campus Room Availability Checker

KBTU, AI-Driven Software Engineering. Nurzhan Kalmurat, 24B031138.
Practice #13 (code vs low-code) and Practice #14 (team workflow: issues, branch, PR, review).

Fictional room B-204 with three fixed fictional bookings. No real data, no backend, no secrets.

## Setup

Needs Node.js 18+ (only for tests). No npm packages.

```
git clone https://github.com/nurzhan2/Software-Engineering.git
cd Software-Engineering
```

Run the app: open `src/index.html` in a browser.

## Tests

```
npm test
```

or `node tests/rules.test.js`. Exit code 0 = all passed.

## Layout

- `src/` app: `rules.js` (checker logic), `app.js` (UI), `index.html`, `style.css`
- `tests/` test runner and saved output
- `lowcode/` Appsmith JS object (Practice #13)
- `shots/` screenshots
- `docs/` workflow evidence (Practice #14)

## Demos

- Code-based: https://claude.ai/artifact/UsmT6XUyGQMtm3FETdA2Y7
- Low-code (Appsmith): https://app.appsmith.com/app/smart-campus-low-code/page1-6b096f1ca367592a116f466d

## Workflow

Issue -> branch `fix/...` or `test/...` -> commit with `#issue` -> pull request -> review by a teammate -> merge.
Nobody pushes feature changes straight to `main`.
