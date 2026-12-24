# 3. Run, debug and read reports

## Running tests

| Command | What it does |
| --- | --- |
| `npm test` | Runs everything, headless (no visible browser) |
| `npx playwright test tests/login.spec.js` | Runs one file |
| `npx playwright test -g "locked user"` | Runs tests whose title contains the text |
| `npx playwright test --project=chromium` | Desktop only |
| `npm run test:headed` | Shows the browser while it runs |
| `npm run test:ui` | Opens UI mode: pick tests, watch them, time-travel through steps |
| `npx playwright test --debug` | Opens the Inspector and pauses at each action |

## Reading the terminal output

Each line shows `[project] › file:line › describe › test title`. At the end you get a count of passed, failed and skipped tests. A failed test prints the line that failed, what was expected and what was received, plus the path to a screenshot.

## The HTML report

```bash
npm run report
```

Open a failed test to see steps, errors, the screenshot, and the trace if one was recorded.

## Traces

A trace is a recording of a test: every action, a DOM snapshot before and after each one, network calls and console logs. To record one for every test while investigating:

```bash
npx playwright test --trace on
npx playwright show-report
```

## A debugging routine that works

1. Read the error message. Which locator or assertion failed?
2. Run just that test: `npx playwright test -g "title" --project=chromium --headed`.
3. Check the screenshot or trace. Is the element really on the screen? Is the text what you expected?
4. Decide: is this a bug in the app, a wrong expectation in the test, or a wrong locator? Only the first one is a product defect.
5. Never fix a flaky test by adding `waitForTimeout`. Wait for a condition instead (see the next guide).

Next: [Write your first test](04-writing-tests.md).
