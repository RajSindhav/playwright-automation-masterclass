# 2. Tour of the project

```
.
├── demo-app/            The website we test
│   ├── server.js        Tiny web server and fake API (no libraries)
│   └── public/          The pages the browser sees (index.html, app.js)
├── pages/               Page Objects: one class per screen
├── fixtures/            Test data and custom fixtures
├── tests/               The test files (*.spec.js)
├── ai/                  AI test-case generator and its self-test
├── docs/                These guides
├── .github/workflows/   CI configuration (GitHub Actions)
├── learning-journal/    My earlier JavaScript lessons
├── playwright.config.js Settings for Playwright
└── package.json         Project info, dependencies and npm scripts
```

## package.json

The `scripts` section defines shortcuts. `npm test` runs `playwright test`. `npm run report` runs `playwright show-report`. Note that `npm test` does not need the word `run`, but other scripts do.

## playwright.config.js, line by line in plain words

- `testDir: './tests'`: look for tests in the `tests` folder.
- `fullyParallel: true`: run tests at the same time to be faster. This is why every test must be independent.
- `retries`: on CI, re-run a failing test twice. Locally, no retries, so failures are obvious.
- `reporter`: print a list in the terminal and also create an HTML report.
- `baseURL`: lets tests write `page.goto('/')` instead of the full address.
- `testIdAttribute: 'data-test'`: tells `getByTestId` which HTML attribute to look for. Playwright's default is `data-testid`. Our demo app uses `data-test`. Getting this wrong makes tests time out waiting for elements, which is exactly what happened when this suite was first written.
- `trace` and `screenshot`: save debugging evidence only when something fails.
- `projects`: run every test in two setups, desktop Chrome and a Pixel 7 phone.
- `webServer`: start `demo-app/server.js` before tests and wait until its port answers.

## The demo app

`demo-app/server.js` is the system under test. It has two API routes (`/api/login`, `/api/products`) and serves the page. The page (`public/index.html` + `app.js`) has five screens: login, products, cart, checkout and done. Elements that tests need carry a `data-test` attribute. Asking developers for stable attributes like this is a real QA habit.

## Next

[Run, debug and read reports](03-running-and-debugging.md).
